export const id = 328;
export const ids = [328];
export const modules = {
  42907: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      PartyStripFigures: () => WC
    });
    var IC = zC(81),
      wC = zC(7998),
      cC = zC(40123),
      gC = zC(42914),
      yC = zC(42931),
      kC = zC(7990),
      GC = zC(42308),
      vC = zC(42320),
      pC = zC(7993);

    function nC(CC) {
      return (0, GC.e)(CC)
    }

    function MC(CC, FC, zC) {
      const IC = CC.getBoundingClientRect(),
        wC = IC.left + FC * IC.width / zC,
        cC = IC.left + (FC + 1) * IC.width / zC,
        gC = (wC + cC) / 2;
      let yC = null;
      for (const iC of CC.querySelectorAll("canvas")) {
        const CC = iC.getBoundingClientRect();
        "hidden" === iC.style.visibility || 0 === CC.width || gC < CC.left || gC >= CC.right || (null === yC || Math.abs(CC.left + CC.width / 2 - gC) < Math.abs(yC.rect.left + yC.rect.width / 2 - gC)) && (yC = {
          canvas: iC,
          rect: CC
        })
      }
      if (null === yC) return null;
      const {
        canvas: kC,
        rect: GC
      } = yC, vC = kC.width / GC.width, pC = Math.max(GC.top, IC.top), nC = Math.min(GC.bottom, IC.bottom), MC = Math.round((Math.max(GC.left, wC) - GC.left) * vC), NC = Math.round((pC - GC.top) * vC);
      return {
        canvas: kC,
        x: MC,
        y: NC,
        width: Math.round((Math.min(GC.right, cC) - GC.left) * vC) - MC,
        height: Math.round((nC - GC.top) * vC) - NC
      }
    }
    class NC {
      constructor(CC, FC, zC) {
        this.container = CC, this.onDone = zC, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.tn = () => {
          this.frame++;
          let CC = !1,
            FC = 0;
          if (this.keys.forEach(((zC, IC) => {
              var wC;
              if (void 0 !== pC.h.current().still(zC)) return;
              FC++;
              const cC = MC(this.container, IC, this.keys.length);
              if (null === cC) return void this.shownSince.delete(IC);
              const gC = null !== (wC = this.shownSince.get(IC)) && void 0 !== wC ? wC : this.frame;
              if (this.shownSince.set(IC, gC), CC || this.frame - gC < 20) return;
              CC = !0;
              const yC = (0, vC.k)(cC);
              null !== yC ? (pC.h.keep(zC, yC), FC--) : this.shownSince.set(IC, this.frame)
            })), 0 === FC) return this.stop(), void this.onDone();
          this.cancelFrame = nC(this.tn)
        }, this.keys = (0, pC.d)(FC), this.endAfter(6e4), this.cancelFrame = nC(this.tn)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(CC) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), CC))
      }
    }
    var iC = zC(5500),
      tC = zC(3824),
      JC = zC(169),
      fC = zC(5858);

    function UC(CC) {
      const FC = (0, iC.i)(CC.cosmetics.emote);
      return FC.length > 0 ? FC : tC.g
    }

    function SC(CC, FC) {
      const [zC, wC] = (0, IC.useState)(new Map), cC = (0, IC.useRef)(CC);
      cC.current = CC;
      const gC = JSON.stringify(CC.map((CC => CC.name)));
      return (0, IC.useEffect)((() => {
        const CC = cC.current.map((CC => CC.name)).filter((CC => "" !== CC));
        if (!FC || 0 === CC.length) return;
        const zC = new Set,
          IC = (CC, FC) => {
            const IC = setTimeout((() => {
              zC.delete(IC), FC()
            }), CC);
            zC.add(IC)
          },
          gC = CC => {
            IC(2e4 + 2e4 * Math.random(), (() => {
              const FC = cC.current.find((FC => FC.name === CC));
              if (void 0 === FC) return;
              if (document.hidden) return void gC(CC);
              const zC = (0, JC.Nb)(UC(FC));
              wC((FC => new Map(FC).set(CC, zC))), IC((0, fC.c)(zC) + 250, (() => {
                wC((FC => {
                  const zC = new Map(FC);
                  return zC.delete(CC), zC
                })), gC(CC)
              }))
            }))
          };
        for (const FC of CC) gC(FC);
        return () => {
          for (const CC of zC) clearTimeout(CC);
          wC(new Map)
        }
      }), [FC, gC]), (0, IC.useMemo)((() => {
        if (0 !== zC.size) return CC.map((CC => {
          var FC;
          return null !== (FC = zC.get(CC.name)) && void 0 !== FC ? FC : null
        }))
      }), [CC, zC])
    }
    var PC = zC(1449);
    const WC = (0, IC.memo)((function(CC) {
      let {
        people: FC,
        onShown: zC,
        onStills: GC
      } = CC;
      const vC = (0, IC.useRef)(null),
        pC = (0, IC.useRef)(zC);
      pC.current = zC;
      const nC = (0, IC.useRef)(!1),
        MC = (0, IC.useRef)(null),
        iC = FC.map((CC => Object.entries((0, wC.o)(CC.cosmetics)))),
        tC = JSON.stringify(iC),
        JC = (0, IC.useMemo)((() => {
          const CC = iC.map(((CC, FC) => ({
            cosmetics: CC,
            size: 0 === FC ? kC.h : kC.k,
            rR: null,
            animation: gC.j,
            lift: kC.d
          })));
          return {
            figures: CC,
            shown: CC.map((() => !0)),
            onDrawn: () => {
              var CC, FC;
              nC.current = !0, null === (CC = MC.current) || void 0 === CC || CC.drawn(), null === (FC = pC.current) || void 0 === FC || FC.call(pC, !0)
            }
          }
        }), [tC]),
        fC = void 0 !== GC,
        UC = SC(FC, !fC),
        WC = (0, IC.useMemo)((() => void 0 === UC ? JC : {
          ...JC,
          emotes: UC
        }), [JC, UC]);
      return (0, yC.e)(vC, cC.f, WC), (0, IC.useEffect)((() => {
        var CC;
        nC.current = !1, null === (CC = pC.current) || void 0 === CC || CC.call(pC, !1)
      }), [JC]), (0, IC.useEffect)((() => {
        if (!fC) return;
        const CC = new NC(vC.current, FC, GC);
        return nC.current && CC.drawn(), MC.current = CC, () => {
          CC.stop(), MC.current = null
        }
      }), [fC, tC]), (0, PC.jsx)("div", {
        className: "PartyStripFigures",
        ref: vC
      })
    }))
  },
  42931: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC
    });
    var IC = zC(81),
      wC = zC(6490);

    function cC(CC, FC, zC) {
      const cC = (0, IC.useRef)(null),
        {
          width: gC,
          height: yC
        } = (0, wC.e)(CC);
      (0, IC.useEffect)((() => {
        const zC = FC(CC.current);
        return cC.current = zC, () => {
          zC.close(), cC.current = null
        }
      }), [CC, FC]), (0, IC.useEffect)((() => {
        gC <= 0 || yC <= 0 || cC.current.resize(gC, yC)
      }), [gC, yC]), (0, IC.useEffect)((() => {
        cC.current.show(zC)
      }), [zC])
    }
  },
  42914: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => nC,
      g: () => pC,
      j: () => kC
    });
    var IC = zC(42926),
      wC = zC(42922);

    function cC(CC, FC) {
      let [zC, IC, wC] = CC;
      return [0, .5, 1].map((CC => ({
        timeFraction: CC,
        rotation: {
          iw: "catmull-rom-spline",
          point: [zC, IC, wC + (.5 === CC ? FC : 0)]
        }
      })))
    }

    function gC(CC, FC, zC) {
      return {
        Gw: 3200,
        loop: !0,
        nw: {
          Root: {
            timeline: [0, .5, 1].map((CC => ({
              timeFraction: CC,
              position: {
                iw: "catmull-rom-spline",
                point: [0, .5 === CC ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((CC => ({
              timeFraction: CC,
              rotation: {
                iw: "catmull-rom-spline",
                point: [0, .25 === CC ? .12 : .75 === CC ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: cC(CC, zC)
          },
          ArmRightMesh: {
            timeline: cC(FC, -zC)
          }
        }
      }
    }
    const yC = gC([0, 0, 0], [0, 0, 0], .07),
      kC = (0, wC.e)((0, IC.b)(yC), "mobIdle"),
      GC = gC([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      vC = gC([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      pC = (0, wC.e)((0, IC.b)(GC), "gunReady"),
      nC = (0, wC.e)((0, IC.b)(vC), "gunAimed")
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);