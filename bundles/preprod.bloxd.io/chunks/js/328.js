export const id = 328;
export const ids = [328];
export const modules = {
  43176: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      PartyStripFigures: () => WU
    });
    var EU = aU(76),
      cU = aU(7992),
      XU = aU(40427),
      dU = aU(43181),
      HU = aU(43197),
      sU = aU(7985),
      hU = aU(42555),
      DU = aU(42563),
      vU = aU(7990);

    function AU(UU) {
      return (0, hU.c)(UU)
    }

    function nU(UU, pU, aU) {
      const EU = UU.getBoundingClientRect(),
        cU = EU.left + pU * EU.width / aU,
        XU = EU.left + (pU + 1) * EU.width / aU,
        dU = (cU + XU) / 2;
      let HU = null;
      for (const KU of UU.querySelectorAll("canvas")) {
        const UU = KU.getBoundingClientRect();
        "hidden" === KU.style.visibility || 0 === UU.width || dU < UU.left || dU >= UU.right || (null === HU || Math.abs(UU.left + UU.width / 2 - dU) < Math.abs(HU.rect.left + HU.rect.width / 2 - dU)) && (HU = {
          canvas: KU,
          rect: UU
        })
      }
      if (null === HU) return null;
      const {
        canvas: sU,
        rect: hU
      } = HU, DU = sU.width / hU.width, vU = Math.max(hU.top, EU.top), AU = Math.min(hU.bottom, EU.bottom), nU = Math.round((Math.max(hU.left, cU) - hU.left) * DU), MU = Math.round((vU - hU.top) * DU);
      return {
        canvas: sU,
        x: nU,
        y: MU,
        width: Math.round((Math.min(hU.right, XU) - hU.left) * DU) - nU,
        height: Math.round((AU - hU.top) * DU) - MU
      }
    }
    class MU {
      constructor(UU, pU, aU) {
        this.container = UU, this.onDone = aU, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.rA = () => {
          this.frame++;
          let UU = !1,
            pU = 0;
          if (this.keys.forEach(((aU, EU) => {
              var cU;
              if (void 0 !== vU.f.current().still(aU)) return;
              pU++;
              const XU = nU(this.container, EU, this.keys.length);
              if (null === XU) return void this.shownSince.delete(EU);
              const dU = null !== (cU = this.shownSince.get(EU)) && void 0 !== cU ? cU : this.frame;
              if (this.shownSince.set(EU, dU), UU || this.frame - dU < 20) return;
              UU = !0;
              const HU = (0, DU.f)(XU);
              null !== HU ? (vU.f.keep(aU, HU), pU--) : this.shownSince.set(EU, this.frame)
            })), 0 === pU) return this.stop(), void this.onDone();
          this.cancelFrame = AU(this.rA)
        }, this.keys = (0, vU.c)(pU), this.endAfter(6e4), this.cancelFrame = AU(this.rA)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(UU) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), UU))
      }
    }
    var KU = aU(5509),
      VU = aU(3799),
      bU = aU(153),
      CU = aU(5883);

    function rU(UU) {
      const pU = (0, KU.d)(UU.cosmetics.emote);
      return pU.length > 0 ? pU : VU.e
    }

    function TU(UU, pU) {
      const [aU, cU] = (0, EU.useState)(new Map), XU = (0, EU.useRef)(UU);
      XU.current = UU;
      const dU = JSON.stringify(UU.map((UU => UU.name)));
      return (0, EU.useEffect)((() => {
        const UU = XU.current.map((UU => UU.name)).filter((UU => "" !== UU));
        if (!pU || 0 === UU.length) return;
        const aU = new Set,
          EU = (UU, pU) => {
            const EU = setTimeout((() => {
              aU.delete(EU), pU()
            }), UU);
            aU.add(EU)
          },
          dU = UU => {
            EU(2e4 + 2e4 * Math.random(), (() => {
              const pU = XU.current.find((pU => pU.name === UU));
              if (void 0 === pU) return;
              if (document.hidden) return void dU(UU);
              const aU = (0, bU.ec)(rU(pU));
              cU((pU => new Map(pU).set(UU, aU))), EU((0, CU.b)(aU) + 250, (() => {
                cU((pU => {
                  const aU = new Map(pU);
                  return aU.delete(UU), aU
                })), dU(UU)
              }))
            }))
          };
        for (const pU of UU) dU(pU);
        return () => {
          for (const UU of aU) clearTimeout(UU);
          cU(new Map)
        }
      }), [pU, dU]), (0, EU.useMemo)((() => {
        if (0 !== aU.size) return UU.map((UU => {
          var pU;
          return null !== (pU = aU.get(UU.name)) && void 0 !== pU ? pU : null
        }))
      }), [UU, aU])
    }
    var fU = aU(1455);
    const WU = (0, EU.memo)((function(UU) {
      let {
        people: pU,
        onShown: aU,
        onStills: hU
      } = UU;
      const DU = (0, EU.useRef)(null),
        vU = (0, EU.useRef)(aU);
      vU.current = aU;
      const AU = (0, EU.useRef)(!1),
        nU = (0, EU.useRef)(null),
        KU = pU.map((UU => Object.entries((0, cU.p)(UU.cosmetics)))),
        VU = JSON.stringify(KU),
        bU = (0, EU.useMemo)((() => {
          const UU = KU.map(((UU, pU) => ({
            cosmetics: UU,
            size: 0 === pU ? sU.g : sU.k,
            oR: null,
            animation: dU.i,
            lift: sU.c
          })));
          return {
            figures: UU,
            shown: UU.map((() => !0)),
            onDrawn: () => {
              var UU, pU;
              AU.current = !0, null === (UU = nU.current) || void 0 === UU || UU.drawn(), null === (pU = vU.current) || void 0 === pU || pU.call(vU, !0)
            }
          }
        }), [VU]),
        CU = void 0 !== hU,
        rU = TU(pU, !CU),
        WU = (0, EU.useMemo)((() => void 0 === rU ? bU : {
          ...bU,
          emotes: rU
        }), [bU, rU]);
      return (0, HU.d)(DU, XU.f, WU), (0, EU.useEffect)((() => {
        var UU;
        AU.current = !1, null === (UU = vU.current) || void 0 === UU || UU.call(vU, !1)
      }), [bU]), (0, EU.useEffect)((() => {
        if (!CU) return;
        const UU = new MU(DU.current, pU, hU);
        return AU.current && UU.drawn(), nU.current = UU, () => {
          UU.stop(), nU.current = null
        }
      }), [CU, VU]), (0, fU.jsx)("div", {
        className: "PartyStripFigures",
        ref: DU
      })
    }))
  },
  43197: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU
    });
    var EU = aU(76),
      cU = aU(6508);

    function XU(UU, pU, aU) {
      const XU = (0, EU.useRef)(null),
        {
          width: dU,
          height: HU
        } = (0, cU.e)(UU);
      (0, EU.useEffect)((() => {
        const aU = pU(UU.current);
        return XU.current = aU, () => {
          aU.close(), XU.current = null
        }
      }), [UU, pU]), (0, EU.useEffect)((() => {
        dU <= 0 || HU <= 0 || XU.current.resize(dU, HU)
      }), [dU, HU]), (0, EU.useEffect)((() => {
        XU.current.show(aU)
      }), [aU])
    }
  },
  43181: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU,
      g: () => vU,
      i: () => sU
    });
    var EU = aU(43191),
      cU = aU(43185);

    function XU(UU, pU) {
      let [aU, EU, cU] = UU;
      return [0, .5, 1].map((UU => ({
        timeFraction: UU,
        rotation: {
          Kc: "catmull-rom-spline",
          point: [aU, EU, cU + (.5 === UU ? pU : 0)]
        }
      })))
    }

    function dU(UU, pU, aU) {
      return {
        Dc: 3200,
        loop: !0,
        Ac: {
          Root: {
            timeline: [0, .5, 1].map((UU => ({
              timeFraction: UU,
              position: {
                Kc: "catmull-rom-spline",
                point: [0, .5 === UU ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((UU => ({
              timeFraction: UU,
              rotation: {
                Kc: "catmull-rom-spline",
                point: [0, .25 === UU ? .12 : .75 === UU ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: XU(UU, aU)
          },
          ArmRightMesh: {
            timeline: XU(pU, -aU)
          }
        }
      }
    }
    const HU = dU([0, 0, 0], [0, 0, 0], .07),
      sU = (0, cU.e)((0, EU.d)(HU), "mobIdle"),
      hU = dU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      DU = dU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      vU = (0, cU.e)((0, EU.d)(hU), "gunReady"),
      AU = (0, cU.e)((0, EU.d)(DU), "gunAimed")
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);