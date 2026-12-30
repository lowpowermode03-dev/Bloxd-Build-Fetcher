export const id = 293;
export const ids = [293];
export const modules = {
  42991: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm = Um(50),
      xm = Um(6308);

    function Am(mm, Hm, Um) {
      const Am = (0, dm.useRef)(null),
        {
          width: Dm,
          height: Bm
        } = (0, xm.e)(mm);
      (0, dm.useEffect)((() => {
        const Um = Hm(mm.current);
        return Am.current = Um, () => {
          Um.close(), Am.current = null
        }
      }), [mm, Hm]), (0, dm.useEffect)((() => {
        Dm <= 0 || Bm <= 0 || Am.current.resize(Dm, Bm)
      }), [Dm, Bm]), (0, dm.useEffect)((() => {
        Am.current.show(Um)
      }), [Um])
    }
  },
  42969: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm,
      g: () => hm,
      i: () => Pm
    });
    var dm = Um(42983),
      xm = Um(42975);

    function Am(mm, Hm) {
      let [Um, dm, xm] = mm;
      return [0, .5, 1].map((mm => ({
        timeFraction: mm,
        rotation: {
          ud: "catmull-rom-spline",
          point: [Um, dm, xm + (.5 === mm ? Hm : 0)]
        }
      })))
    }

    function Dm(mm, Hm, Um) {
      return {
        Cd: 3200,
        loop: !0,
        od: {
          Root: {
            timeline: [0, .5, 1].map((mm => ({
              timeFraction: mm,
              position: {
                ud: "catmull-rom-spline",
                point: [0, .5 === mm ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((mm => ({
              timeFraction: mm,
              rotation: {
                ud: "catmull-rom-spline",
                point: [0, .25 === mm ? .12 : .75 === mm ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Am(mm, Um)
          },
          ArmRightMesh: {
            timeline: Am(Hm, -Um)
          }
        }
      }
    }
    const Bm = Dm([0, 0, 0], [0, 0, 0], .07),
      Pm = (0, xm.c)((0, dm.d)(Bm), "mobIdle"),
      Lm = Dm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Fm = Dm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      hm = (0, xm.c)((0, dm.d)(Lm), "gunReady"),
      bm = (0, xm.c)((0, dm.d)(Fm), "gunAimed")
  },
  40132: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      h: () => Lm
    });
    var dm = Um(2061),
      xm = Um(3784);

    function Am(mm) {
      var Hm;
      return {
        ...xm.c.store,
        yaw: xm.c.store.yaw + (null !== (Hm = dm.c[mm].previewYaw) && void 0 !== Hm ? Hm : 0)
      }
    }

    function Dm(mm, Hm) {
      mm instanceof Promise ? mm.then(Hm).catch((mm => {
        console.error("Couldn't open the preview", mm)
      })) : Hm(mm)
    }
    class Bm {
      constructor(mm) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Dm(mm, (mm => {
          this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
        }))
      }
      show(mm) {
        var Hm;
        this.view = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.show(mm)
      }
      resize(mm, Hm) {
        var Um;
        this.size = {
          width: mm,
          height: Hm
        }, null === (Um = this.opened) || void 0 === Um || Um.resize(mm, Hm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    class Pm {
      constructor(mm) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), Dm(mm, (mm => {
          if (this.closed) mm.close();
          else {
            this.opened = mm, null !== this.size && mm.resize(...this.size);
            for (const [Hm, Um] of this.cosmetics) mm.setCosmetic(Hm, Um);
            null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.isReady()) && void 0 !== mm && mm
      }
      setCosmetic(mm, Hm) {
        var Um;
        this.cosmetics.set(mm, Hm), null === (Um = this.opened) || void 0 === Um || Um.setCosmetic(mm, Hm)
      }
      setNametag(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setNametag(mm)
      }
      playEmote(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.playEmote(mm)
      }
      setArmour(mm) {
        var Hm;
        this.armour = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setArmour(mm)
      }
      showScene(mm) {
        var Hm;
        this.sceneShown = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.showScene(mm)
      }
      setParked(mm) {
        var Hm;
        this.parked = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setParked(mm)
      }
      setStill(mm) {
        var Hm;
        this.still = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setStill(mm)
      }
      setOrbit(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setOrbit(mm)
      }
      resetCamera() {
        var mm;
        null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
      }
      setZoom(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setZoom(mm)
      }
      async untilDrawn(mm) {
        var Hm;
        await this.ready, await (null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.untilDrawn(mm))
      }
      async untilShown() {
        var mm, Hm;
        await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (Hm = mm.untilShown) || void 0 === Hm ? void 0 : Hm.call(mm))
      }
      lastShown() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.lastShown()) && void 0 !== mm ? mm : null
      }
      drawWaitState() {
        var mm, Hm, Um;
        return null === this.opened ? {
          opened: "false"
        } : null !== (mm = null === (Hm = (Um = this.opened).drawWaitState) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : {}
      }
      cantDraw() {
        var mm, Hm, Um;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm || null === (Um = Hm.cantDraw) || void 0 === Um ? void 0 : Um.call(Hm)) && void 0 !== mm && mm
      }
      resize() {
        for (var mm, Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        this.size = Um, null === (mm = this.opened) || void 0 === mm || mm.resize(...Um)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    const Lm = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(mm) {
        this.host = mm
      }
      setDefaultHost(mm) {
        this.makeDefault = mm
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
      openMob(mm) {
        return new Bm(this.current().openMob(mm))
      }
      openPet(mm) {
        return new Bm(this.current().openPet(mm))
      }
      openMobLineup(mm) {
        return new Bm(this.current().openMobLineup(mm))
      }
      client() {
        return this.current().client
      }
      openCharacter(mm, Hm) {
        return new Pm(this.current().openCharacter(mm, Hm))
      }
    }
  },
  40125: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm.e,
      e: () => Am,
      h: () => dm.h
    });
    var dm = Um(40132);
    class xm {
      constructor() {
        this.client = "wasm"
      }
      open(mm) {
        return Um.e(234).then((() => Um(13842))).then((mm => mm.loadWasmPreviews())).then((() => {
          const Hm = dm.h.hostNow();
          if (Hm === this) throw new Error("the wasm client's previews set no host");
          return mm(Hm)
        }))
      }
      openMob(mm) {
        return this.open((Hm => Hm.openMob(mm)))
      }
      openPet(mm) {
        return this.open((Hm => Hm.openPet(mm)))
      }
      openMobLineup(mm) {
        return this.open((Hm => Hm.openMobLineup(mm)))
      }
      openCharacter(mm, Hm) {
        return this.open((Um => Um.openCharacter(mm, Hm)))
      }
    }

    function Am(mm) {
      return dm.h.openMobLineup(mm)
    }
    dm.h.setDefaultHost((() => new xm))
  },
  68748: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      FrontlineMvpLineup: () => Fm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(40125),
      Bm = Um(42969),
      Pm = Um(42991),
      Lm = Um(1361);
    const Fm = (0, dm.memo)((function(mm) {
      let {
        players: Hm,
        className: Um
      } = mm;
      const xm = (0, dm.useRef)(null),
        Fm = (0, dm.useMemo)((() => Hm.map((mm => {
          let {
            cosmetics: Hm,
            size: Um,
            heldGun: dm
          } = mm;
          return {
            cosmetics: Hm,
            size: Um,
            nZ: dm.name,
            animation: dm.aimed ? Bm.c : Bm.g
          }
        }))), [Hm]),
        hm = function(mm) {
          const [Hm, Um] = (0, dm.useState)([]);
          return (0, dm.useEffect)((() => {
            Um(mm.map((() => !1)));
            const Hm = mm.map(((mm, Hm) => {
              let {
                showAfterMs: dm
              } = mm;
              return window.setTimeout((() => {
                Um((mm => mm.map(((mm, Um) => mm || Um === Hm))))
              }), dm)
            }));
            return () => {
              for (const mm of Hm) window.clearTimeout(mm)
            }
          }), [mm]), Hm
        }(Hm),
        bm = (0, dm.useMemo)((() => ({
          figures: Fm,
          shown: hm
        })), [Fm, hm]);
      return (0, Pm.b)(xm, Dm.e, bm), (0, Lm.jsx)("div", {
        className: Am()("MobPreview", Um),
        ref: xm
      })
    }))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);