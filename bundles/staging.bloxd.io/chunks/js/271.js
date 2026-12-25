export const id = 271;
export const ids = [270, 271];
export const modules = {
  54522: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      CharacterPreview: () => Xt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(5898),
      Lt = Bt(799),
      Yt = Bt(4772),
      Dt = Bt(4675),
      dt = Bt(39432),
      xt = Bt(5845),
      nt = Bt(4688),
      Ut = Bt(1595),
      Mt = Bt(4673),
      it = Bt(4678),
      Wt = Bt(39001),
      ft = Bt(1338);

    function Kt(tt, rt, Bt, kt) {
      let {
        framing: St,
        owner: Nt
      } = Bt;
      try {
        (0, Ut.logClientErrorFromEveryPage)(rt, {
          site: "characterPreview",
          step: tt,
          framing: St,
          owner: Nt,
          client: dt.h.client(),
          ...null === kt || void 0 === kt ? void 0 : kt()
        })
      } catch (gt) {
        console.warn("Failed to log the character preview's failure", gt)
      }
    }
    const Zt = new Set;
    const Xt = (0, Nt.memo)((0, Nt.forwardRef)((function(tt, rt) {
      let {
        onReady: Bt,
        onDrawn: kt,
        onLateDrawn: Ut,
        onSetupFailed: Xt,
        owner: Qt = "other",
        framing: wt = "player",
        forcedCosmetics: ht,
        Gd: Ot,
        emotePlaySeq: jt,
        turntableFromYaw: Pt = null,
        nametag: ct,
        loadingCover: bt = !0,
        loadingOutfit: mt,
        zoom: yt,
        still: Ft = !1,
        KB: pt = !1
      } = tt;
      const st = (0, Nt.useRef)(null),
        {
          width: Ct,
          height: Vt
        } = (0, gt.d)(st),
        Tt = (0, Nt.useRef)(null),
        ut = (0, Nt.useRef)({}),
        Jt = (0, Nt.useRef)({}),
        [At, qt] = (0, Nt.useState)(0),
        zt = (0, Nt.useRef)(0),
        lt = At > 0,
        ot = (0, Nt.useRef)(Bt);
      ot.current = Bt;
      const et = (0, Nt.useRef)(kt);
      et.current = kt;
      const Ht = (0, Nt.useRef)(Ut);
      Ht.current = Ut;
      const vt = (0, Nt.useRef)(Xt);
      vt.current = Xt;
      const It = (0, Nt.useRef)(null),
        Gt = (0, Nt.useRef)(!1),
        Rt = (0, Nt.useRef)(ct);
      Rt.current = ct;
      const Et = (0, Nt.useRef)(yt);
      Et.current = yt;
      const tr = (0, Nt.useRef)(yt),
        rr = (0, Nt.useRef)(0),
        Br = (0, Nt.useRef)(!1),
        [kr, Sr] = (0, Nt.useState)(!0),
        Nr = (0, Nt.useRef)(!0),
        gr = (0, Nt.useCallback)((tt => {
          Nr.current = tt, Sr(tt)
        }), []),
        Lr = bt && kr,
        [Yr, Dr] = (0, Nt.useState)(Lr),
        [dr, xr] = (0, Nt.useState)(!1);
      Yr !== Lr && (Dr(Lr), xr(!Lr && bt));
      const nr = (0, Nt.useCallback)((() => {
          xr(!1)
        }), []),
        [Ur, Mr] = (0, Nt.useState)(),
        ir = Object.keys(ut.current).length > 0 ? ut.current : null !== mt && void 0 !== mt ? mt : {},
        Wr = null !== Ur && void 0 !== Ur ? Ur : (0, it.u)(ir, ht),
        fr = (0, Nt.useRef)({
          framing: wt,
          owner: Qt
        }),
        Kr = (0, Nt.useCallback)((() => {
          const tt = Tt.current,
            rt = Boolean(et.current) && !Gt.current,
            Bt = Nr.current;
          if (!tt || !rt && !Bt || !Br.current) return;
          const kt = {};
          It.current = kt, queueMicrotask((() => {
            if (It.current !== kt) return;
            Bt && Tt.current === tt && Mr((0, it.u)(ut.current, Jt.current));
            const St = Promise.all(Lt.s.map((rt => tt.untilDrawn(rt)))),
              Nt = St.then((() => function(tt) {
                var rt;
                const Bt = null === (rt = tt.untilShown) || void 0 === rt ? void 0 : rt.call(tt);
                return Bt ? new Promise((tt => {
                  const rt = setTimeout(tt, 1e4);
                  Bt.finally((() => {
                    clearTimeout(rt), tt()
                  }))
                })) : Promise.resolve()
              }(tt))).then((() => {
                var rt;
                return !(null !== (rt = tt.cantDraw) && void 0 !== rt && rt.call(tt))
              }), (rt => (console.error("Failed to draw the character preview", rt), Tt.current === tt && It.current === kt && tt.isReady() && Kt("draw", rt, fr.current), !1))),
              gt = new Promise((tt => {
                setTimeout((() => {
                  tt("capped")
                }), 1e4)
              })),
              Yt = St.then((() => "ended"), (() => "ended"));
            Promise.race([Yt, gt]).then((tt => "capped" === tt ? tt : Nt)).then((St => {
              if (Tt.current !== tt || It.current !== kt) return;
              Bt && Nr.current && gr(!1);
              const gt = et.current;
              rt && !Gt.current && gt && (Gt.current = !0, "capped" === St ? function(tt, rt, Bt, kt, St) {
                Zt.has(Bt.owner) || (Zt.add(Bt.owner), Kt("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), Bt, (() => {
                  var rt;
                  return {
                    ...null === (rt = tt.drawWaitState) || void 0 === rt ? void 0 : rt.call(tt),
                    ...(0, Wt.deviceLogFields)()
                  }
                }))), kt(!1), rt.then((tt => {
                  tt && St()
                }))
              }(tt, Nt, fr.current, gt, (() => {
                var rt;
                Tt.current === tt && It.current === kt && tt.isReady() && (null === (rt = Ht.current) || void 0 === rt || rt.call(Ht))
              })) : gt(St))
            }))
          }))
        }), [gr]);
      return (0, Nt.useImperativeHandle)(rt, (() => {
        const tt = (tt, rt) => {
          var Bt;
          (ut.current[tt] = rt, null !== ht && void 0 !== ht && ht[tt]) || (null === (Bt = Tt.current) || void 0 === Bt || Bt.setCosmetic(tt, rt), Kr())
        };
        return {
          updateCosmetic: tt,
          setAllCosmetics(rt) {
            for (const kt of Lt.s) {
              var Bt;
              tt(kt, null !== (Bt = rt[kt]) && void 0 !== Bt ? Bt : (0, Yt.d)(kt))
            }
          },
          isReady() {
            var tt, rt;
            return null !== (tt = null === (rt = Tt.current) || void 0 === rt ? void 0 : rt.isReady()) && void 0 !== tt && tt
          },
          resetCamera() {
            var tt;
            null === (tt = Tt.current) || void 0 === tt || tt.resetCamera()
          },
          setOrbit(tt) {
            var rt;
            null === (rt = Tt.current) || void 0 === rt || rt.setOrbit(tt)
          },
          turnCamera(tt) {
            var rt;
            const Bt = Dt.d[wt];
            null === (rt = Tt.current) || void 0 === rt || rt.setOrbit({
              ...Bt,
              yaw: Bt.yaw + tt
            })
          },
          async ensureReadyForCapture(tt) {
            var rt;
            await (null === (rt = Tt.current) || void 0 === rt ? void 0 : rt.untilDrawn(tt))
          },
          getDevTools() {
            var tt;
            return null !== (tt = Tt.current) && void 0 !== tt && tt.isReady() ? Tt.current.dev : null
          },
          hideNametag() {
            var tt;
            return rr.current++, null === (tt = Tt.current) || void 0 === tt || tt.setNametag(null), () => {
              var tt, rt;
              (rr.current--, 0 === rr.current) && (null === (tt = Tt.current) || void 0 === tt || tt.setNametag(null !== (rt = Rt.current) && void 0 !== rt ? rt : null))
            }
          }
        }
      }), [ht, wt, Kr]), (0, Nt.useEffect)((() => {
        const tt = xt.e.register(Qt);
        let rt = !0;
        return (() => {
          const tt = dt.h.openCharacter(st.current, wt);
          Tt.current = tt, Jt.current = {}, qt(0), tt.ready.then((() => {
            rt && Tt.current === tt && (zt.current++, qt(zt.current), tr.current = Et.current, void 0 !== Et.current && tt.setZoom(Et.current), ot.current())
          })).catch((Bt => {
            var kt;
            (console.error("Failed to set up the character preview", Bt), rt && Tt.current === tt) && (gr(!1), Kt("setup", Bt, fr.current), null === (kt = vt.current) || void 0 === kt || kt.call(vt))
          }))
        })(), () => {
          rt = !1, tt();
          Tt.current.close(), Tt.current = null
        }
      }), []), (0, Nt.useEffect)((() => {
        Tt.current.setStill(Ft)
      }), [Ft]), (0, Nt.useEffect)((() => {
        Ct <= 0 || Vt <= 0 || Tt.current.resize(Ct, Vt)
      }), [Ct, Vt]), (0, Nt.useEffect)((() => {
        if (!lt || tr.current === yt) return;
        tr.current = yt;
        const tt = Tt.current;
        void 0 === yt ? (tt.resetCamera(), tt.setOrbit(Dt.d[wt])) : tt.setZoom(yt)
      }), [yt, lt, wt]), (0, Nt.useEffect)((() => {
        if (0 === At) return;
        const tt = Jt.current;
        for (const rt of Lt.s) {
          const Bt = null === ht || void 0 === ht ? void 0 : ht[rt],
            kt = tt[rt];
          Bt && Bt !== kt ? Tt.current.setCosmetic(rt, Bt) : !Bt && kt && ut.current[rt] && Tt.current.setCosmetic(rt, ut.current[rt])
        }
        Jt.current = {
          ...ht
        }, Br.current = !0, Kr()
      }), [ht, At, Kr]), (0, Nt.useEffect)((() => {
        lt && Tt.current.playEmote(null !== Ot && void 0 !== Ot ? Ot : null)
      }), [Ot, jt, lt]), (0, Nt.useEffect)((() => {
        lt && Tt.current.showScene(pt)
      }), [pt, lt]), (0, Nt.useEffect)((() => {
        lt && 0 === rr.current && Tt.current.setNametag(null !== ct && void 0 !== ct ? ct : null)
      }), [ct, lt]), (0, Nt.useEffect)((() => {
        if (!dr) return;
        const tt = window.setTimeout(nr, 500);
        return () => {
          window.clearTimeout(tt)
        }
      }), [dr, nr]), (0, Nt.useEffect)((() => {
        if (!lt || null === Pt || Lr) return;
        const tt = Tt.current,
          {
            pitch: rt,
            radius: Bt
          } = Dt.d[wt];
        if (tt.setOrbit({
            yaw: (0, it.p)(Pt),
            pitch: rt,
            radius: Bt
          }), (0, nt.d)()) return () => {
          Tt.current === tt && tt.resetCamera()
        };
        const kt = performance.now();
        let St = 0;
        const Nt = gt => {
          Tt.current === tt && (tt.setOrbit({
            yaw: Pt + (gt - kt) / 6e3 * 2 * Math.PI,
            pitch: rt,
            radius: Bt
          }), St = requestAnimationFrame(Nt))
        };
        return St = requestAnimationFrame(Nt), () => {
          cancelAnimationFrame(St), Tt.current === tt && tt.resetCamera()
        }
      }), [lt, Pt, Lr]), (0, ft.jsx)("div", {
        className: St()("CharCustomisationPreview", {
          CharCustomisationPreviewLoading: Lr
        }),
        ref: st,
        children: (Lr || dr) && (0, ft.jsx)(Mt.e, {
          framing: wt,
          turntableFromYaw: Pt,
          zoom: yt,
          outfit: Wr,
          leaving: !Lr,
          onGone: nr
        })
      })
    })))
  },
  39001: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      deviceLogFields: () => gt
    });
    var kt = Bt(3094),
      St = Bt(969);

    function Nt(tt) {
      return "number" === typeof tt && Number.isFinite(tt) && tt > 0 ? String(tt) : "unknown"
    }

    function gt() {
      var tt;
      return {
        gpu: null !== (tt = (0, St.x)()) && void 0 !== tt ? tt : "unknown",
        deviceMemory: Nt((0, kt.r)()),
        cores: Nt(navigator.hardwareConcurrency)
      }
    }
  },
  39436: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      i: () => Dt
    });
    var kt = Bt(2018),
      St = Bt(4675);

    function Nt(tt) {
      var rt;
      return {
        ...St.d.store,
        yaw: St.d.store.yaw + (null !== (rt = kt.c[tt].previewYaw) && void 0 !== rt ? rt : 0)
      }
    }

    function gt(tt, rt) {
      tt instanceof Promise ? tt.then(rt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : rt(tt)
    }
    class Lt {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var rt;
        this.view = tt, null === (rt = this.opened) || void 0 === rt || rt.show(tt)
      }
      resize(tt, rt) {
        var Bt;
        this.size = {
          width: tt,
          height: rt
        }, null === (Bt = this.opened) || void 0 === Bt || Bt.resize(tt, rt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Yt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), gt(tt, (tt => {
          if (this.closed) tt.close();
          else {
            this.opened = tt, null !== this.size && tt.resize(...this.size);
            for (const [rt, Bt] of this.cosmetics) tt.setCosmetic(rt, Bt);
            null !== this.armour && tt.setArmour(this.armour), this.still && tt.setStill(!0), this.sceneShown && tt.showScene(!0), this.parked && tt.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, rt;
        return null !== (tt = null === (rt = this.opened) || void 0 === rt ? void 0 : rt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, rt) {
        var Bt;
        this.cosmetics.set(tt, rt), null === (Bt = this.opened) || void 0 === Bt || Bt.setCosmetic(tt, rt)
      }
      setNametag(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setNametag(tt)
      }
      playEmote(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.playEmote(tt)
      }
      setArmour(tt) {
        var rt;
        this.armour = tt, null === (rt = this.opened) || void 0 === rt || rt.setArmour(tt)
      }
      showScene(tt) {
        var rt;
        this.sceneShown = tt, null === (rt = this.opened) || void 0 === rt || rt.showScene(tt)
      }
      setParked(tt) {
        var rt;
        this.parked = tt, null === (rt = this.opened) || void 0 === rt || rt.setParked(tt)
      }
      setStill(tt) {
        var rt;
        this.still = tt, null === (rt = this.opened) || void 0 === rt || rt.setStill(tt)
      }
      setOrbit(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      setZoom(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setZoom(tt)
      }
      async untilDrawn(tt) {
        var rt;
        await this.ready, await (null === (rt = this.opened) || void 0 === rt ? void 0 : rt.untilDrawn(tt))
      }
      async untilShown() {
        var tt, rt;
        await this.ready, await (null === (tt = this.opened) || void 0 === tt || null === (rt = tt.untilShown) || void 0 === rt ? void 0 : rt.call(tt))
      }
      drawWaitState() {
        var tt, rt, Bt;
        return null === this.opened ? {
          opened: "false"
        } : null !== (tt = null === (rt = (Bt = this.opened).drawWaitState) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : {}
      }
      cantDraw() {
        var tt, rt, Bt;
        return null !== (tt = null === (rt = this.opened) || void 0 === rt || null === (Bt = rt.cantDraw) || void 0 === Bt ? void 0 : Bt.call(rt)) && void 0 !== tt && tt
      }
      resize() {
        for (var tt, rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        this.size = Bt, null === (tt = this.opened) || void 0 === tt || tt.resize(...Bt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const Dt = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(tt) {
        return new Lt(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Lt(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Lt(this.current().openMobLineup(tt))
      }
      client() {
        return this.current().client
      }
      openCharacter(tt, rt) {
        return new Yt(this.current().openCharacter(tt, rt))
      }
    }
  },
  39432: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt.e,
      e: () => Nt,
      h: () => kt.i
    });
    var kt = Bt(39436);
    class St {
      constructor() {
        this.client = "wasm"
      }
      open(tt) {
        return Bt.e(231).then((() => Bt(13360))).then((tt => tt.loadWasmPreviews())).then((() => {
          const rt = kt.i.hostNow();
          if (rt === this) throw new Error("the wasm client's previews set no host");
          return tt(rt)
        }))
      }
      openMob(tt) {
        return this.open((rt => rt.openMob(tt)))
      }
      openPet(tt) {
        return this.open((rt => rt.openPet(tt)))
      }
      openMobLineup(tt) {
        return this.open((rt => rt.openMobLineup(tt)))
      }
      openCharacter(tt, rt) {
        return this.open((Bt => Bt.openCharacter(tt, rt)))
      }
    }

    function Nt(tt) {
      return kt.i.openMobLineup(tt)
    }
    kt.i.setDefaultHost((() => new St))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);