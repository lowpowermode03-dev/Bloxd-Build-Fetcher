export const id = 320;
export const ids = [320];
export const modules = {
  42226: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      PartyStripFigures: () => Xt
    });
    var kt = Bt(69),
      St = Bt(7341),
      Nt = Bt(39432),
      gt = Bt(42235),
      Lt = Bt(42248),
      Yt = Bt(7336),
      Dt = Bt(41648),
      dt = Bt(41661),
      xt = Bt(7338);

    function nt(tt) {
      return (0, Dt.c)(tt)
    }
    class Ut {
      constructor(tt, rt, Bt) {
        this.container = tt, this.onDone = Bt, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.kn = () => {
          this.frame++;
          let tt = !1,
            rt = 0;
          if (this.keys.forEach(((Bt, kt) => {
              var St;
              if (void 0 !== xt.g.current().still(Bt)) return;
              rt++;
              const Nt = function(tt, rt, Bt) {
                const kt = tt.getBoundingClientRect(),
                  St = kt.left + rt * kt.width / Bt,
                  Nt = kt.left + (rt + 1) * kt.width / Bt,
                  gt = (St + Nt) / 2;
                let Lt = null;
                for (const it of tt.querySelectorAll("canvas")) {
                  const tt = it.getBoundingClientRect();
                  "hidden" === it.style.visibility || 0 === tt.width || gt < tt.left || gt >= tt.right || (null === Lt || Math.abs(tt.left + tt.width / 2 - gt) < Math.abs(Lt.rect.left + Lt.rect.width / 2 - gt)) && (Lt = {
                    canvas: it,
                    rect: tt
                  })
                }
                if (null === Lt) return null;
                const {
                  canvas: Yt,
                  rect: Dt
                } = Lt, dt = Yt.width / Dt.width, xt = Math.max(Dt.top, kt.top), nt = Math.min(Dt.bottom, kt.bottom), Ut = Math.round((Math.max(Dt.left, St) - Dt.left) * dt), Mt = Math.round((xt - Dt.top) * dt);
                return {
                  canvas: Yt,
                  x: Ut,
                  y: Mt,
                  width: Math.round((Math.min(Dt.right, Nt) - Dt.left) * dt) - Ut,
                  height: Math.round((nt - Dt.top) * dt) - Mt
                }
              }(this.container, kt, this.keys.length);
              if (null === Nt) return void this.shownSince.delete(kt);
              const gt = null !== (St = this.shownSince.get(kt)) && void 0 !== St ? St : this.frame;
              if (this.shownSince.set(kt, gt), tt || this.frame - gt < 20) return;
              tt = !0;
              const Lt = (0, dt.g)(Nt);
              null !== Lt ? (xt.g.keep(Bt, Lt), rt--) : this.shownSince.set(kt, this.frame)
            })), 0 === rt) return this.stop(), void this.onDone();
          this.cancelFrame = nt(this.kn)
        }, this.keys = (0, xt.e)(rt), this.endAfter(6e4), this.cancelFrame = nt(this.kn)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(tt) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), tt))
      }
    }
    var Mt = Bt(4772),
      it = Bt(3245),
      Wt = Bt(155),
      ft = Bt(5116);

    function Kt(tt, rt) {
      const [Bt, St] = (0, kt.useState)(new Map), Nt = (0, kt.useRef)(tt);
      Nt.current = tt;
      const gt = JSON.stringify(tt.map((tt => tt.name)));
      return (0, kt.useEffect)((() => {
        const tt = Nt.current.map((tt => tt.name)).filter((tt => "" !== tt));
        if (!rt || 0 === tt.length) return;
        const Bt = new Set,
          kt = (tt, rt) => {
            const kt = setTimeout((() => {
              Bt.delete(kt), rt()
            }), tt);
            Bt.add(kt)
          },
          gt = tt => {
            kt(2e4 + 2e4 * Math.random(), (() => {
              const rt = Nt.current.find((rt => rt.name === tt));
              if (void 0 === rt) return;
              if (document.hidden) return void gt(tt);
              const Bt = (0, Wt.Pb)(function(tt) {
                const rt = (0, Mt.h)(tt.cosmetics.emote);
                return rt.length > 0 ? rt : it.i
              }(rt));
              St((rt => new Map(rt).set(tt, Bt))), kt((0, ft.e)(Bt) + 250, (() => {
                St((rt => {
                  const Bt = new Map(rt);
                  return Bt.delete(tt), Bt
                })), gt(tt)
              }))
            }))
          };
        for (const rt of tt) gt(rt);
        return () => {
          for (const tt of Bt) clearTimeout(tt);
          St(new Map)
        }
      }), [rt, gt]), (0, kt.useMemo)((() => {
        if (0 !== Bt.size) return tt.map((tt => {
          var rt;
          return null !== (rt = Bt.get(tt.name)) && void 0 !== rt ? rt : null
        }))
      }), [tt, Bt])
    }
    var Zt = Bt(1338);
    const Xt = (0, kt.memo)((function(tt) {
      let {
        people: rt,
        onShown: Bt,
        onStills: Dt
      } = tt;
      const dt = (0, kt.useRef)(null),
        xt = (0, kt.useRef)(Bt);
      xt.current = Bt;
      const nt = (0, kt.useRef)(!1),
        Mt = (0, kt.useRef)(null),
        it = rt.map((tt => Object.entries((0, St.n)(tt.cosmetics)))),
        Wt = JSON.stringify(it),
        ft = (0, kt.useMemo)((() => {
          const tt = it.map(((tt, rt) => ({
            cosmetics: tt,
            size: 0 === rt ? Yt.h : Yt.l,
            YF: null,
            animation: gt.g,
            lift: Yt.d
          })));
          return {
            figures: tt,
            shown: tt.map((() => !0)),
            onDrawn: () => {
              var tt, rt;
              nt.current = !0, null === (tt = Mt.current) || void 0 === tt || tt.drawn(), null === (rt = xt.current) || void 0 === rt || rt.call(xt, !0)
            }
          }
        }), [Wt]),
        Xt = void 0 !== Dt,
        Qt = Kt(rt, !Xt),
        wt = (0, kt.useMemo)((() => void 0 === Qt ? ft : {
          ...ft,
          emotes: Qt
        }), [ft, Qt]);
      return (0, Lt.e)(dt, Nt.e, wt), (0, kt.useEffect)((() => {
        var tt;
        nt.current = !1, null === (tt = xt.current) || void 0 === tt || tt.call(xt, !1)
      }), [ft]), (0, kt.useEffect)((() => {
        if (!Xt) return;
        const tt = new Ut(dt.current, rt, Dt);
        return nt.current && tt.drawn(), Mt.current = tt, () => {
          tt.stop(), Mt.current = null
        }
      }), [Xt, Wt]), (0, Zt.jsx)("div", {
        className: "PartyStripFigures",
        ref: dt
      })
    }))
  },
  42248: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt
    });
    var kt = Bt(69),
      St = Bt(5898);

    function Nt(tt, rt, Bt) {
      const Nt = (0, kt.useRef)(null),
        {
          width: gt,
          height: Lt
        } = (0, St.d)(tt);
      (0, kt.useEffect)((() => {
        const Bt = rt(tt.current);
        return Nt.current = Bt, () => {
          Bt.close(), Nt.current = null
        }
      }), [tt, rt]), (0, kt.useEffect)((() => {
        gt <= 0 || Lt <= 0 || Nt.current.resize(gt, Lt)
      }), [gt, Lt]), (0, kt.useEffect)((() => {
        Nt.current.show(Bt)
      }), [Bt])
    }
  },
  42235: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt,
      e: () => xt,
      g: () => Yt
    });
    var kt = Bt(42243),
      St = Bt(42239);

    function Nt(tt, rt) {
      let [Bt, kt, St] = tt;
      return [0, .5, 1].map((tt => ({
        timeFraction: tt,
        rotation: {
          lk: "catmull-rom-spline",
          point: [Bt, kt, St + (.5 === tt ? rt : 0)]
        }
      })))
    }

    function gt(tt, rt, Bt) {
      return {
        uk: 3200,
        loop: !0,
        Ak: {
          Root: {
            timeline: [0, .5, 1].map((tt => ({
              timeFraction: tt,
              position: {
                lk: "catmull-rom-spline",
                point: [0, .5 === tt ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((tt => ({
              timeFraction: tt,
              rotation: {
                lk: "catmull-rom-spline",
                point: [0, .25 === tt ? .12 : .75 === tt ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Nt(tt, Bt)
          },
          ArmRightMesh: {
            timeline: Nt(rt, -Bt)
          }
        }
      }
    }
    const Lt = gt([0, 0, 0], [0, 0, 0], .07),
      Yt = (0, St.d)((0, kt.d)(Lt), "mobIdle"),
      Dt = gt([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      dt = gt([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      xt = (0, St.d)((0, kt.d)(Dt), "gunReady"),
      nt = (0, St.d)((0, kt.d)(dt), "gunAimed")
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);