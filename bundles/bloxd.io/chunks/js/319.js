export const id = 319;
export const ids = [319];
export const modules = {
  42027: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      PartyStripFigures: () => qk
    });
    var Qk = Gk(68),
      hk = Gk(7179),
      ck = Gk(39215),
      xk = Gk(42033),
      Hk = Gk(42047),
      Jk = Gk(7171),
      dk = Gk(41450),
      Zk = Gk(41465),
      jk = Gk(7173);

    function Mk(kk) {
      return (0, dk.d)(kk)
    }
    class nk {
      constructor(kk, mk, Gk) {
        this.container = kk, this.onDone = Gk, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.kM = () => {
          this.frame++;
          let kk = !1,
            mk = 0;
          if (this.keys.forEach(((Gk, Qk) => {
              var hk;
              if (void 0 !== jk.h.current().still(Gk)) return;
              mk++;
              const ck = function(kk, mk, Gk) {
                const Qk = kk.getBoundingClientRect(),
                  hk = Qk.left + mk * Qk.width / Gk,
                  ck = Qk.left + (mk + 1) * Qk.width / Gk,
                  xk = (hk + ck) / 2;
                let Hk = null;
                for (const Xk of kk.querySelectorAll("canvas")) {
                  const kk = Xk.getBoundingClientRect();
                  "hidden" === Xk.style.visibility || 0 === kk.width || xk < kk.left || xk >= kk.right || (null === Hk || Math.abs(kk.left + kk.width / 2 - xk) < Math.abs(Hk.rect.left + Hk.rect.width / 2 - xk)) && (Hk = {
                    canvas: Xk,
                    rect: kk
                  })
                }
                if (null === Hk) return null;
                const {
                  canvas: Jk,
                  rect: dk
                } = Hk, Zk = Jk.width / dk.width, jk = Math.max(dk.top, Qk.top), Mk = Math.min(dk.bottom, Qk.bottom), nk = Math.round((Math.max(dk.left, hk) - dk.left) * Zk), ek = Math.round((jk - dk.top) * Zk);
                return {
                  canvas: Jk,
                  x: nk,
                  y: ek,
                  width: Math.round((Math.min(dk.right, ck) - dk.left) * Zk) - nk,
                  height: Math.round((Mk - dk.top) * Zk) - ek
                }
              }(this.container, Qk, this.keys.length);
              if (null === ck) return void this.shownSince.delete(Qk);
              const xk = null !== (hk = this.shownSince.get(Qk)) && void 0 !== hk ? hk : this.frame;
              if (this.shownSince.set(Qk, xk), kk || this.frame - xk < 20) return;
              kk = !0;
              const Hk = (0, Zk.g)(ck);
              null !== Hk ? (jk.h.keep(Gk, Hk), mk--) : this.shownSince.set(Qk, this.frame)
            })), 0 === mk) return this.stop(), void this.onDone();
          this.cancelFrame = Mk(this.kM)
        }, this.keys = (0, jk.d)(mk), this.endAfter(6e4), this.cancelFrame = Mk(this.kM)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(kk) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), kk))
      }
    }
    var ek = Gk(4606),
      Xk = Gk(3307),
      Uk = Gk(450),
      gk = Gk(4969);

    function lk(kk, mk) {
      const [Gk, hk] = (0, Qk.useState)(new Map), ck = (0, Qk.useRef)(kk);
      ck.current = kk;
      const xk = JSON.stringify(kk.map((kk => kk.name)));
      return (0, Qk.useEffect)((() => {
        const kk = ck.current.map((kk => kk.name)).filter((kk => "" !== kk));
        if (!mk || 0 === kk.length) return;
        const Gk = new Set,
          Qk = (kk, mk) => {
            const Qk = setTimeout((() => {
              Gk.delete(Qk), mk()
            }), kk);
            Gk.add(Qk)
          },
          xk = kk => {
            Qk(2e4 + 2e4 * Math.random(), (() => {
              const mk = ck.current.find((mk => mk.name === kk));
              if (void 0 === mk) return;
              if (document.hidden) return void xk(kk);
              const Gk = (0, Uk.Ob)(function(kk) {
                const mk = (0, ek.e)(kk.cosmetics.emote);
                return mk.length > 0 ? mk : Xk.f
              }(mk));
              hk((mk => new Map(mk).set(kk, Gk))), Qk((0, gk.d)(Gk) + 250, (() => {
                hk((mk => {
                  const Gk = new Map(mk);
                  return Gk.delete(kk), Gk
                })), xk(kk)
              }))
            }))
          };
        for (const mk of kk) xk(mk);
        return () => {
          for (const kk of Gk) clearTimeout(kk);
          hk(new Map)
        }
      }), [mk, xk]), (0, Qk.useMemo)((() => {
        if (0 !== Gk.size) return kk.map((kk => {
          var mk;
          return null !== (mk = Gk.get(kk.name)) && void 0 !== mk ? mk : null
        }))
      }), [kk, Gk])
    }
    var pk = Gk(1322);
    const qk = (0, Qk.memo)((function(kk) {
      let {
        people: mk,
        onShown: Gk,
        onStills: dk
      } = kk;
      const Zk = (0, Qk.useRef)(null),
        jk = (0, Qk.useRef)(Gk);
      jk.current = Gk;
      const Mk = (0, Qk.useRef)(!1),
        ek = (0, Qk.useRef)(null),
        Xk = mk.map((kk => Object.entries((0, hk.p)(kk.cosmetics)))),
        Uk = JSON.stringify(Xk),
        gk = (0, Qk.useMemo)((() => {
          const kk = Xk.map(((kk, mk) => ({
            cosmetics: kk,
            size: 0 === mk ? Jk.f : Jk.i,
            eD: null,
            animation: xk.j,
            lift: Jk.c
          })));
          return {
            figures: kk,
            shown: kk.map((() => !0)),
            onDrawn: () => {
              var kk, mk;
              Mk.current = !0, null === (kk = ek.current) || void 0 === kk || kk.drawn(), null === (mk = jk.current) || void 0 === mk || mk.call(jk, !0)
            }
          }
        }), [Uk]),
        qk = void 0 !== dk,
        Ck = lk(mk, !qk),
        Rk = (0, Qk.useMemo)((() => void 0 === Ck ? gk : {
          ...gk,
          emotes: Ck
        }), [gk, Ck]);
      return (0, Hk.b)(Zk, ck.f, Rk), (0, Qk.useEffect)((() => {
        var kk;
        Mk.current = !1, null === (kk = jk.current) || void 0 === kk || kk.call(jk, !1)
      }), [gk]), (0, Qk.useEffect)((() => {
        if (!qk) return;
        const kk = new nk(Zk.current, mk, dk);
        return Mk.current && kk.drawn(), ek.current = kk, () => {
          kk.stop(), ek.current = null
        }
      }), [qk, Uk]), (0, pk.jsx)("div", {
        className: "PartyStripFigures",
        ref: Zk
      })
    }))
  },
  42047: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck
    });
    var Qk = Gk(68),
      hk = Gk(5760);

    function ck(kk, mk, Gk) {
      const ck = (0, Qk.useRef)(null),
        {
          width: xk,
          height: Hk
        } = (0, hk.b)(kk);
      (0, Qk.useEffect)((() => {
        const Gk = mk(kk.current);
        return ck.current = Gk, () => {
          Gk.close(), ck.current = null
        }
      }), [kk, mk]), (0, Qk.useEffect)((() => {
        xk <= 0 || Hk <= 0 || ck.current.resize(xk, Hk)
      }), [xk, Hk]), (0, Qk.useEffect)((() => {
        ck.current.show(Gk)
      }), [Gk])
    }
  },
  42033: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk,
      g: () => jk,
      j: () => Jk
    });
    var Qk = Gk(42040),
      hk = Gk(42037);

    function ck(kk, mk) {
      let [Gk, Qk, hk] = kk;
      return [0, .5, 1].map((kk => ({
        timeFraction: kk,
        rotation: {
          Nc: "catmull-rom-spline",
          point: [Gk, Qk, hk + (.5 === kk ? mk : 0)]
        }
      })))
    }

    function xk(kk, mk, Gk) {
      return {
        Oc: 3200,
        loop: !0,
        bc: {
          Root: {
            timeline: [0, .5, 1].map((kk => ({
              timeFraction: kk,
              position: {
                Nc: "catmull-rom-spline",
                point: [0, .5 === kk ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((kk => ({
              timeFraction: kk,
              rotation: {
                Nc: "catmull-rom-spline",
                point: [0, .25 === kk ? .12 : .75 === kk ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: ck(kk, Gk)
          },
          ArmRightMesh: {
            timeline: ck(mk, -Gk)
          }
        }
      }
    }
    const Hk = xk([0, 0, 0], [0, 0, 0], .07),
      Jk = (0, hk.b)((0, Qk.b)(Hk), "mobIdle"),
      dk = xk([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Zk = xk([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      jk = (0, hk.b)((0, Qk.b)(dk), "gunReady"),
      Mk = (0, hk.b)((0, Qk.b)(Zk), "gunAimed")
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);