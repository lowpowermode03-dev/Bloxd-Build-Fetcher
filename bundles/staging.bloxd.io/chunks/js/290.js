export const id = 290;
export const ids = [290];
export const modules = {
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
  },
  67901: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      FrontlineMvpLineup: () => dt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(39432),
      Lt = Bt(42235),
      Yt = Bt(42248),
      Dt = Bt(1338);
    const dt = (0, kt.memo)((function(tt) {
      let {
        players: rt,
        className: Bt
      } = tt;
      const St = (0, kt.useRef)(null),
        dt = (0, kt.useMemo)((() => rt.map((tt => {
          let {
            cosmetics: rt,
            size: Bt,
            heldGun: kt
          } = tt;
          return {
            cosmetics: rt,
            size: Bt,
            YF: kt.name,
            animation: kt.aimed ? Lt.b : Lt.e
          }
        }))), [rt]),
        xt = function(tt) {
          const [rt, Bt] = (0, kt.useState)([]);
          return (0, kt.useEffect)((() => {
            Bt(tt.map((() => !1)));
            const rt = tt.map(((tt, rt) => {
              let {
                showAfterMs: kt
              } = tt;
              return window.setTimeout((() => {
                Bt((tt => tt.map(((tt, Bt) => tt || Bt === rt))))
              }), kt)
            }));
            return () => {
              for (const tt of rt) window.clearTimeout(tt)
            }
          }), [tt]), rt
        }(rt),
        nt = (0, kt.useMemo)((() => ({
          figures: dt,
          shown: xt
        })), [dt, xt]);
      return (0, Yt.e)(St, gt.e, nt), (0, Dt.jsx)("div", {
        className: Nt()("MobPreview", Bt),
        ref: St
      })
    }))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);