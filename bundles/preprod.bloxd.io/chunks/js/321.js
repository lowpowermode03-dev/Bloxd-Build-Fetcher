export const id = 321;
export const ids = [321];
export const modules = {
  42678: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      PartyStripFigures: () => nZ
    });
    var aZ = QZ(74),
      sZ = QZ(7618),
      GZ = QZ(39895),
      pZ = QZ(42682),
      yZ = QZ(42698),
      rZ = QZ(7610),
      NZ = QZ(42087),
      gZ = QZ(42100),
      IZ = QZ(7615);

    function CZ(ZZ) {
      return (0, NZ.d)(ZZ)
    }
    class KZ {
      constructor(ZZ, fZ, QZ) {
        this.container = ZZ, this.onDone = QZ, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.oC = () => {
          this.frame++;
          let ZZ = !1,
            fZ = 0;
          if (this.keys.forEach(((QZ, aZ) => {
              var sZ;
              if (void 0 !== IZ.c.current().still(QZ)) return;
              fZ++;
              const GZ = function(ZZ, fZ, QZ) {
                const aZ = ZZ.getBoundingClientRect(),
                  sZ = aZ.left + fZ * aZ.width / QZ,
                  GZ = aZ.left + (fZ + 1) * aZ.width / QZ,
                  pZ = (sZ + GZ) / 2;
                let yZ = null;
                for (const uZ of ZZ.querySelectorAll("canvas")) {
                  const ZZ = uZ.getBoundingClientRect();
                  "hidden" === uZ.style.visibility || 0 === ZZ.width || pZ < ZZ.left || pZ >= ZZ.right || (null === yZ || Math.abs(ZZ.left + ZZ.width / 2 - pZ) < Math.abs(yZ.rect.left + yZ.rect.width / 2 - pZ)) && (yZ = {
                    canvas: uZ,
                    rect: ZZ
                  })
                }
                if (null === yZ) return null;
                const {
                  canvas: rZ,
                  rect: NZ
                } = yZ, gZ = rZ.width / NZ.width, IZ = Math.max(NZ.top, aZ.top), CZ = Math.min(NZ.bottom, aZ.bottom), KZ = Math.round((Math.max(NZ.left, sZ) - NZ.left) * gZ), vZ = Math.round((IZ - NZ.top) * gZ);
                return {
                  canvas: rZ,
                  x: KZ,
                  y: vZ,
                  width: Math.round((Math.min(NZ.right, GZ) - NZ.left) * gZ) - KZ,
                  height: Math.round((CZ - NZ.top) * gZ) - vZ
                }
              }(this.container, aZ, this.keys.length);
              if (null === GZ) return void this.shownSince.delete(aZ);
              const pZ = null !== (sZ = this.shownSince.get(aZ)) && void 0 !== sZ ? sZ : this.frame;
              if (this.shownSince.set(aZ, pZ), ZZ || this.frame - pZ < 20) return;
              ZZ = !0;
              const yZ = (0, gZ.g)(GZ);
              null !== yZ ? (IZ.c.keep(QZ, yZ), fZ--) : this.shownSince.set(aZ, this.frame)
            })), 0 === fZ) return this.stop(), void this.onDone();
          this.cancelFrame = CZ(this.oC)
        }, this.keys = (0, IZ.b)(fZ), this.endAfter(6e4), this.cancelFrame = CZ(this.oC)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(ZZ) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), ZZ))
      }
    }
    var vZ = QZ(4940),
      uZ = QZ(3354),
      qZ = QZ(167),
      zZ = QZ(5367);

    function hZ(ZZ, fZ) {
      const [QZ, sZ] = (0, aZ.useState)(new Map), GZ = (0, aZ.useRef)(ZZ);
      GZ.current = ZZ;
      const pZ = JSON.stringify(ZZ.map((ZZ => ZZ.name)));
      return (0, aZ.useEffect)((() => {
        const ZZ = GZ.current.map((ZZ => ZZ.name)).filter((ZZ => "" !== ZZ));
        if (!fZ || 0 === ZZ.length) return;
        const QZ = new Set,
          aZ = (ZZ, fZ) => {
            const aZ = setTimeout((() => {
              QZ.delete(aZ), fZ()
            }), ZZ);
            QZ.add(aZ)
          },
          pZ = ZZ => {
            aZ(2e4 + 2e4 * Math.random(), (() => {
              const fZ = GZ.current.find((fZ => fZ.name === ZZ));
              if (void 0 === fZ) return;
              if (document.hidden) return void pZ(ZZ);
              const QZ = (0, qZ.Yb)(function(ZZ) {
                const fZ = (0, vZ.j)(ZZ.cosmetics.emote);
                return fZ.length > 0 ? fZ : uZ.f
              }(fZ));
              sZ((fZ => new Map(fZ).set(ZZ, QZ))), aZ((0, zZ.e)(QZ) + 250, (() => {
                sZ((fZ => {
                  const QZ = new Map(fZ);
                  return QZ.delete(ZZ), QZ
                })), pZ(ZZ)
              }))
            }))
          };
        for (const fZ of ZZ) pZ(fZ);
        return () => {
          for (const ZZ of QZ) clearTimeout(ZZ);
          sZ(new Map)
        }
      }), [fZ, pZ]), (0, aZ.useMemo)((() => {
        if (0 !== QZ.size) return ZZ.map((ZZ => {
          var fZ;
          return null !== (fZ = QZ.get(ZZ.name)) && void 0 !== fZ ? fZ : null
        }))
      }), [ZZ, QZ])
    }
    var oZ = QZ(1395);
    const nZ = (0, aZ.memo)((function(ZZ) {
      let {
        people: fZ,
        onShown: QZ,
        onStills: NZ
      } = ZZ;
      const gZ = (0, aZ.useRef)(null),
        IZ = (0, aZ.useRef)(QZ);
      IZ.current = QZ;
      const CZ = (0, aZ.useRef)(!1),
        vZ = (0, aZ.useRef)(null),
        uZ = fZ.map((ZZ => Object.entries((0, sZ.m)(ZZ.cosmetics)))),
        qZ = JSON.stringify(uZ),
        zZ = (0, aZ.useMemo)((() => {
          const ZZ = uZ.map(((ZZ, fZ) => ({
            cosmetics: ZZ,
            size: 0 === fZ ? rZ.h : rZ.i,
            WH: null,
            animation: pZ.g,
            lift: rZ.d
          })));
          return {
            figures: ZZ,
            shown: ZZ.map((() => !0)),
            onDrawn: () => {
              var ZZ, fZ;
              CZ.current = !0, null === (ZZ = vZ.current) || void 0 === ZZ || ZZ.drawn(), null === (fZ = IZ.current) || void 0 === fZ || fZ.call(IZ, !0)
            }
          }
        }), [qZ]),
        nZ = void 0 !== NZ,
        JZ = hZ(fZ, !nZ),
        cZ = (0, aZ.useMemo)((() => void 0 === JZ ? zZ : {
          ...zZ,
          emotes: JZ
        }), [zZ, JZ]);
      return (0, yZ.e)(gZ, GZ.g, cZ), (0, aZ.useEffect)((() => {
        var ZZ;
        CZ.current = !1, null === (ZZ = IZ.current) || void 0 === ZZ || ZZ.call(IZ, !1)
      }), [zZ]), (0, aZ.useEffect)((() => {
        if (!nZ) return;
        const ZZ = new KZ(gZ.current, fZ, NZ);
        return CZ.current && ZZ.drawn(), vZ.current = ZZ, () => {
          ZZ.stop(), vZ.current = null
        }
      }), [nZ, qZ]), (0, oZ.jsx)("div", {
        className: "PartyStripFigures",
        ref: gZ
      })
    }))
  },
  42698: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ
    });
    var aZ = QZ(74),
      sZ = QZ(6141);

    function GZ(ZZ, fZ, QZ) {
      const GZ = (0, aZ.useRef)(null),
        {
          width: pZ,
          height: yZ
        } = (0, sZ.b)(ZZ);
      (0, aZ.useEffect)((() => {
        const QZ = fZ(ZZ.current);
        return GZ.current = QZ, () => {
          QZ.close(), GZ.current = null
        }
      }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
        pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
      }), [pZ, yZ]), (0, aZ.useEffect)((() => {
        GZ.current.show(QZ)
      }), [QZ])
    }
  },
  42682: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => CZ,
      f: () => IZ,
      g: () => rZ
    });
    var aZ = QZ(42695),
      sZ = QZ(42688);

    function GZ(ZZ, fZ) {
      let [QZ, aZ, sZ] = ZZ;
      return [0, .5, 1].map((ZZ => ({
        timeFraction: ZZ,
        rotation: {
          hG: "catmull-rom-spline",
          point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
        }
      })))
    }

    function pZ(ZZ, fZ, QZ) {
      return {
        KG: 3200,
        loop: !0,
        uG: {
          Root: {
            timeline: [0, .5, 1].map((ZZ => ({
              timeFraction: ZZ,
              position: {
                hG: "catmull-rom-spline",
                point: [0, .5 === ZZ ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ZZ => ({
              timeFraction: ZZ,
              rotation: {
                hG: "catmull-rom-spline",
                point: [0, .25 === ZZ ? .12 : .75 === ZZ ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: GZ(ZZ, QZ)
          },
          ArmRightMesh: {
            timeline: GZ(fZ, -QZ)
          }
        }
      }
    }
    const yZ = pZ([0, 0, 0], [0, 0, 0], .07),
      rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
      NZ = pZ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      gZ = pZ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
      CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);