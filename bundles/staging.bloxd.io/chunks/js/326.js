export const id = 326;
export const ids = [326];
export const modules = {
  42921: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      PartyStripFigures: () => WD
    });
    var cD = aD(70),
      mD = aD(7866),
      kD = aD(40156),
      TD = aD(42927),
      vD = aD(42939),
      nD = aD(7855),
      sD = aD(42339),
      ID = aD(42351),
      uD = aD(7857);

    function yD(DD) {
      return (0, sD.b)(DD)
    }
    class SD {
      constructor(DD, ED, aD) {
        this.container = DD, this.onDone = aD, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.My = () => {
          this.frame++;
          let DD = !1,
            ED = 0;
          if (this.keys.forEach(((aD, cD) => {
              var mD;
              if (void 0 !== uD.f.current().still(aD)) return;
              ED++;
              const kD = function(DD, ED, aD) {
                const cD = DD.getBoundingClientRect(),
                  mD = cD.left + ED * cD.width / aD,
                  kD = cD.left + (ED + 1) * cD.width / aD,
                  TD = (mD + kD) / 2;
                let vD = null;
                for (const FD of DD.querySelectorAll("canvas")) {
                  const DD = FD.getBoundingClientRect();
                  "hidden" === FD.style.visibility || 0 === DD.width || TD < DD.left || TD >= DD.right || (null === vD || Math.abs(DD.left + DD.width / 2 - TD) < Math.abs(vD.rect.left + vD.rect.width / 2 - TD)) && (vD = {
                    canvas: FD,
                    rect: DD
                  })
                }
                if (null === vD) return null;
                const {
                  canvas: nD,
                  rect: sD
                } = vD, ID = nD.width / sD.width, uD = Math.max(sD.top, cD.top), yD = Math.min(sD.bottom, cD.bottom), SD = Math.round((Math.max(sD.left, mD) - sD.left) * ID), CD = Math.round((uD - sD.top) * ID);
                return {
                  canvas: nD,
                  x: SD,
                  y: CD,
                  width: Math.round((Math.min(sD.right, kD) - sD.left) * ID) - SD,
                  height: Math.round((yD - sD.top) * ID) - CD
                }
              }(this.container, cD, this.keys.length);
              if (null === kD) return void this.shownSince.delete(cD);
              const TD = null !== (mD = this.shownSince.get(cD)) && void 0 !== mD ? mD : this.frame;
              if (this.shownSince.set(cD, TD), DD || this.frame - TD < 20) return;
              DD = !0;
              const vD = (0, ID.j)(kD);
              null !== vD ? (uD.f.keep(aD, vD), ED--) : this.shownSince.set(cD, this.frame)
            })), 0 === ED) return this.stop(), void this.onDone();
          this.cancelFrame = yD(this.My)
        }, this.keys = (0, uD.d)(ED), this.endAfter(6e4), this.cancelFrame = yD(this.My)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(DD) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), DD))
      }
    }
    var CD = aD(5382),
      FD = aD(3786),
      jD = aD(148),
      VD = aD(5771);

    function eD(DD, ED) {
      const [aD, mD] = (0, cD.useState)(new Map), kD = (0, cD.useRef)(DD);
      kD.current = DD;
      const TD = JSON.stringify(DD.map((DD => DD.name)));
      return (0, cD.useEffect)((() => {
        const DD = kD.current.map((DD => DD.name)).filter((DD => "" !== DD));
        if (!ED || 0 === DD.length) return;
        const aD = new Set,
          cD = (DD, ED) => {
            const cD = setTimeout((() => {
              aD.delete(cD), ED()
            }), DD);
            aD.add(cD)
          },
          TD = DD => {
            cD(2e4 + 2e4 * Math.random(), (() => {
              const ED = kD.current.find((ED => ED.name === DD));
              if (void 0 === ED) return;
              if (document.hidden) return void TD(DD);
              const aD = (0, jD.Wb)(function(DD) {
                const ED = (0, CD.j)(DD.cosmetics.emote);
                return ED.length > 0 ? ED : FD.d
              }(ED));
              mD((ED => new Map(ED).set(DD, aD))), cD((0, VD.e)(aD) + 250, (() => {
                mD((ED => {
                  const aD = new Map(ED);
                  return aD.delete(DD), aD
                })), TD(DD)
              }))
            }))
          };
        for (const ED of DD) TD(ED);
        return () => {
          for (const DD of aD) clearTimeout(DD);
          mD(new Map)
        }
      }), [ED, TD]), (0, cD.useMemo)((() => {
        if (0 !== aD.size) return DD.map((DD => {
          var ED;
          return null !== (ED = aD.get(DD.name)) && void 0 !== ED ? ED : null
        }))
      }), [DD, aD])
    }
    var bD = aD(1435);
    const WD = (0, cD.memo)((function(DD) {
      let {
        people: ED,
        onShown: aD,
        onStills: sD
      } = DD;
      const ID = (0, cD.useRef)(null),
        uD = (0, cD.useRef)(aD);
      uD.current = aD;
      const yD = (0, cD.useRef)(!1),
        CD = (0, cD.useRef)(null),
        FD = ED.map((DD => Object.entries((0, mD.p)(DD.cosmetics)))),
        jD = JSON.stringify(FD),
        VD = (0, cD.useMemo)((() => {
          const DD = FD.map(((DD, ED) => ({
            cosmetics: DD,
            size: 0 === ED ? nD.d : nD.e,
            hG: null,
            animation: TD.j,
            lift: nD.b
          })));
          return {
            figures: DD,
            shown: DD.map((() => !0)),
            onDrawn: () => {
              var DD, ED;
              yD.current = !0, null === (DD = CD.current) || void 0 === DD || DD.drawn(), null === (ED = uD.current) || void 0 === ED || ED.call(uD, !0)
            }
          }
        }), [jD]),
        WD = void 0 !== sD,
        wD = eD(ED, !WD),
        MD = (0, cD.useMemo)((() => void 0 === wD ? VD : {
          ...VD,
          emotes: wD
        }), [VD, wD]);
      return (0, vD.b)(ID, kD.h, MD), (0, cD.useEffect)((() => {
        var DD;
        yD.current = !1, null === (DD = uD.current) || void 0 === DD || DD.call(uD, !1)
      }), [VD]), (0, cD.useEffect)((() => {
        if (!WD) return;
        const DD = new SD(ID.current, ED, sD);
        return yD.current && DD.drawn(), CD.current = DD, () => {
          DD.stop(), CD.current = null
        }
      }), [WD, jD]), (0, bD.jsx)("div", {
        className: "PartyStripFigures",
        ref: ID
      })
    }))
  },
  42939: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD
    });
    var cD = aD(70),
      mD = aD(6387);

    function kD(DD, ED, aD) {
      const kD = (0, cD.useRef)(null),
        {
          width: TD,
          height: vD
        } = (0, mD.b)(DD);
      (0, cD.useEffect)((() => {
        const aD = ED(DD.current);
        return kD.current = aD, () => {
          aD.close(), kD.current = null
        }
      }), [DD, ED]), (0, cD.useEffect)((() => {
        TD <= 0 || vD <= 0 || kD.current.resize(TD, vD)
      }), [TD, vD]), (0, cD.useEffect)((() => {
        kD.current.show(aD)
      }), [aD])
    }
  },
  42927: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      i: () => uD,
      j: () => nD
    });
    var cD = aD(42934),
      mD = aD(42930);

    function kD(DD, ED) {
      let [aD, cD, mD] = DD;
      return [0, .5, 1].map((DD => ({
        timeFraction: DD,
        rotation: {
          LD: "catmull-rom-spline",
          point: [aD, cD, mD + (.5 === DD ? ED : 0)]
        }
      })))
    }

    function TD(DD, ED, aD) {
      return {
        BD: 3200,
        loop: !0,
        RD: {
          Root: {
            timeline: [0, .5, 1].map((DD => ({
              timeFraction: DD,
              position: {
                LD: "catmull-rom-spline",
                point: [0, .5 === DD ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((DD => ({
              timeFraction: DD,
              rotation: {
                LD: "catmull-rom-spline",
                point: [0, .25 === DD ? .12 : .75 === DD ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: kD(DD, aD)
          },
          ArmRightMesh: {
            timeline: kD(ED, -aD)
          }
        }
      }
    }
    const vD = TD([0, 0, 0], [0, 0, 0], .07),
      nD = (0, mD.d)((0, cD.b)(vD), "mobIdle"),
      sD = TD([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      ID = TD([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      uD = (0, mD.d)((0, cD.b)(sD), "gunReady"),
      yD = (0, mD.d)((0, cD.b)(ID), "gunAimed")
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);