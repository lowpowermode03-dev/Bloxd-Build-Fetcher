export const id = 295;
export const ids = [295];
export const modules = {
  42559: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    var am = Qm(54),
      Xm = Qm(6397);

    function Om(mm, xm, Qm) {
      const Om = (0, am.useRef)(null),
        {
          width: nm,
          height: gm
        } = (0, Xm.d)(mm);
      (0, am.useEffect)((() => {
        const Qm = xm(mm.current);
        return Om.current = Qm, () => {
          Qm.close(), Om.current = null
        }
      }), [mm, xm]), (0, am.useEffect)((() => {
        nm <= 0 || gm <= 0 || Om.current.resize(nm, gm)
      }), [nm, gm]), (0, am.useEffect)((() => {
        Om.current.show(Qm)
      }), [Qm])
    }
  },
  42546: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      f: () => ym,
      h: () => Ym
    });
    var am = Qm(42556),
      Xm = Qm(42552);

    function Om(mm, xm) {
      let [Qm, am, Xm] = mm;
      return [0, .5, 1].map((mm => ({
        timeFraction: mm,
        rotation: {
          Bm: "catmull-rom-spline",
          point: [Qm, am, Xm + (.5 === mm ? xm : 0)]
        }
      })))
    }

    function nm(mm, xm, Qm) {
      return {
        Um: 3200,
        loop: !0,
        wm: {
          Root: {
            timeline: [0, .5, 1].map((mm => ({
              timeFraction: mm,
              position: {
                Bm: "catmull-rom-spline",
                point: [0, .5 === mm ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((mm => ({
              timeFraction: mm,
              rotation: {
                Bm: "catmull-rom-spline",
                point: [0, .25 === mm ? .12 : .75 === mm ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Om(mm, Qm)
          },
          ArmRightMesh: {
            timeline: Om(xm, -Qm)
          }
        }
      }
    }
    const gm = nm([0, 0, 0], [0, 0, 0], .07),
      Ym = (0, Xm.e)((0, am.b)(gm), "mobIdle"),
      cm = nm([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Km = nm([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      ym = (0, Xm.e)((0, am.b)(cm), "gunReady"),
      em = (0, Xm.e)((0, am.b)(Km), "gunAimed")
  },
  39837: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => cm
    });
    var am = Qm(2059),
      Xm = Qm(3804);

    function Om(mm) {
      var xm;
      return {
        ...Xm.c.store,
        yaw: Xm.c.store.yaw + (null !== (xm = am.d[mm].previewYaw) && void 0 !== xm ? xm : 0)
      }
    }

    function nm(mm, xm) {
      mm instanceof Promise ? mm.then(xm).catch((mm => {
        console.error("Couldn't open the preview", mm)
      })) : xm(mm)
    }
    class gm {
      constructor(mm) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nm(mm, (mm => {
          this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
        }))
      }
      show(mm) {
        var xm;
        this.view = mm, null === (xm = this.opened) || void 0 === xm || xm.show(mm)
      }
      resize(mm, xm) {
        var Qm;
        this.size = {
          width: mm,
          height: xm
        }, null === (Qm = this.opened) || void 0 === Qm || Qm.resize(mm, xm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    class Ym {
      constructor(mm) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), nm(mm, (mm => {
          if (this.closed) mm.close();
          else {
            this.opened = mm, null !== this.size && mm.resize(...this.size);
            for (const [xm, Qm] of this.cosmetics) mm.setCosmetic(xm, Qm);
            null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var mm, xm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm ? void 0 : xm.isReady()) && void 0 !== mm && mm
      }
      setCosmetic(mm, xm) {
        var Qm;
        this.cosmetics.set(mm, xm), null === (Qm = this.opened) || void 0 === Qm || Qm.setCosmetic(mm, xm)
      }
      setNametag(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setNametag(mm)
      }
      playEmote(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.playEmote(mm)
      }
      setArmour(mm) {
        var xm;
        this.armour = mm, null === (xm = this.opened) || void 0 === xm || xm.setArmour(mm)
      }
      showScene(mm) {
        var xm;
        this.sceneShown = mm, null === (xm = this.opened) || void 0 === xm || xm.showScene(mm)
      }
      setParked(mm) {
        var xm;
        this.parked = mm, null === (xm = this.opened) || void 0 === xm || xm.setParked(mm)
      }
      setStill(mm) {
        var xm;
        this.still = mm, null === (xm = this.opened) || void 0 === xm || xm.setStill(mm)
      }
      setOrbit(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setOrbit(mm)
      }
      resetCamera() {
        var mm;
        null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
      }
      setZoom(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setZoom(mm)
      }
      async untilDrawn(mm) {
        var xm;
        await this.ready, await (null === (xm = this.opened) || void 0 === xm ? void 0 : xm.untilDrawn(mm))
      }
      async untilShown() {
        var mm, xm;
        await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (xm = mm.untilShown) || void 0 === xm ? void 0 : xm.call(mm))
      }
      lastShown() {
        var mm, xm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm ? void 0 : xm.lastShown()) && void 0 !== mm ? mm : null
      }
      drawWaitState() {
        var mm, xm, Qm;
        return null === this.opened ? {
          opened: "false"
        } : null !== (mm = null === (xm = (Qm = this.opened).drawWaitState) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : {}
      }
      cantDraw() {
        var mm, xm, Qm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm || null === (Qm = xm.cantDraw) || void 0 === Qm ? void 0 : Qm.call(xm)) && void 0 !== mm && mm
      }
      resize() {
        for (var mm, xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        this.size = Qm, null === (mm = this.opened) || void 0 === mm || mm.resize(...Qm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    const cm = new class {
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
        return new gm(this.current().openMob(mm))
      }
      openPet(mm) {
        return new gm(this.current().openPet(mm))
      }
      openMobLineup(mm) {
        return new gm(this.current().openMobLineup(mm))
      }
      client() {
        return this.current().client
      }
      openCharacter(mm, xm) {
        return new Ym(this.current().openCharacter(mm, xm))
      }
    }
  },
  39832: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am.e,
      d: () => Om,
      f: () => am.i
    });
    var am = Qm(39837);
    class Xm {
      constructor() {
        this.client = "wasm"
      }
      open(mm) {
        return Qm.e(235).then((() => Qm(13729))).then((mm => mm.loadWasmPreviews())).then((() => {
          const xm = am.i.hostNow();
          if (xm === this) throw new Error("the wasm client's previews set no host");
          return mm(xm)
        }))
      }
      openMob(mm) {
        return this.open((xm => xm.openMob(mm)))
      }
      openPet(mm) {
        return this.open((xm => xm.openPet(mm)))
      }
      openMobLineup(mm) {
        return this.open((xm => xm.openMobLineup(mm)))
      }
      openCharacter(mm, xm) {
        return this.open((Qm => Qm.openCharacter(mm, xm)))
      }
    }

    function Om(mm) {
      return am.i.openMobLineup(mm)
    }
    am.i.setDefaultHost((() => new Xm))
  },
  68530: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      FrontlineMvpLineup: () => Km
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(39832),
      gm = Qm(42546),
      Ym = Qm(42559),
      cm = Qm(1375);
    const Km = (0, am.memo)((function(mm) {
      let {
        players: xm,
        className: Qm
      } = mm;
      const Xm = (0, am.useRef)(null),
        Km = (0, am.useMemo)((() => xm.map((mm => {
          let {
            cosmetics: xm,
            size: Qm,
            heldGun: am
          } = mm;
          return {
            cosmetics: xm,
            size: Qm,
            nG: am.name,
            animation: am.aimed ? gm.d : gm.f
          }
        }))), [xm]),
        ym = function(mm) {
          const [xm, Qm] = (0, am.useState)([]);
          return (0, am.useEffect)((() => {
            Qm(mm.map((() => !1)));
            const xm = mm.map(((mm, xm) => {
              let {
                showAfterMs: am
              } = mm;
              return window.setTimeout((() => {
                Qm((mm => mm.map(((mm, Qm) => mm || Qm === xm))))
              }), am)
            }));
            return () => {
              for (const mm of xm) window.clearTimeout(mm)
            }
          }), [mm]), xm
        }(xm),
        em = (0, am.useMemo)((() => ({
          figures: Km,
          shown: ym
        })), [Km, ym]);
      return (0, Ym.b)(Xm, nm.d, em), (0, cm.jsx)("div", {
        className: Om()("MobPreview", Qm),
        ref: Xm
      })
    }))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);