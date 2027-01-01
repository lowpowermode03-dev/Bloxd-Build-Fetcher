export const id = 296;
export const ids = [296];
export const modules = {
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
  },
  40126: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      d: () => GC
    });
    var IC = zC(2124),
      wC = zC(3857);

    function cC(CC) {
      var FC;
      return {
        ...wC.c.store,
        yaw: wC.c.store.yaw + (null !== (FC = IC.c[CC].previewYaw) && void 0 !== FC ? FC : 0)
      }
    }

    function gC(CC, FC) {
      CC instanceof Promise ? CC.then(FC).catch((CC => {
        console.error("Couldn't open the preview", CC)
      })) : FC(CC)
    }
    class yC {
      constructor(CC) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
        }))
      }
      show(CC) {
        var FC;
        this.view = CC, null === (FC = this.opened) || void 0 === FC || FC.show(CC)
      }
      resize(CC, FC) {
        var zC;
        this.size = {
          width: CC,
          height: FC
        }, null === (zC = this.opened) || void 0 === zC || zC.resize(CC, FC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    class kC {
      constructor(CC) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), gC(CC, (CC => {
          if (this.closed) CC.close();
          else {
            this.opened = CC, null !== this.size && CC.resize(...this.size);
            for (const [FC, zC] of this.cosmetics) CC.setCosmetic(FC, zC);
            null !== this.armour && CC.setArmour(this.armour), this.still && CC.setStill(!0), this.sceneShown && CC.showScene(!0), this.parked && CC.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.isReady()) && void 0 !== CC && CC
      }
      setCosmetic(CC, FC) {
        var zC;
        this.cosmetics.set(CC, FC), null === (zC = this.opened) || void 0 === zC || zC.setCosmetic(CC, FC)
      }
      setNametag(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setNametag(CC)
      }
      async untilNametagSet() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilNametagSet) || void 0 === FC ? void 0 : FC.call(CC))
      }
      playEmote(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.playEmote(CC)
      }
      setArmour(CC) {
        var FC;
        this.armour = CC, null === (FC = this.opened) || void 0 === FC || FC.setArmour(CC)
      }
      showScene(CC) {
        var FC;
        this.sceneShown = CC, null === (FC = this.opened) || void 0 === FC || FC.showScene(CC)
      }
      setParked(CC) {
        var FC;
        this.parked = CC, null === (FC = this.opened) || void 0 === FC || FC.setParked(CC)
      }
      setStill(CC) {
        var FC;
        this.still = CC, null === (FC = this.opened) || void 0 === FC || FC.setStill(CC)
      }
      setOrbit(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setOrbit(CC)
      }
      resetCamera() {
        var CC;
        null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
      }
      setZoom(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setZoom(CC)
      }
      async untilDrawn(CC) {
        var FC;
        await this.ready, await (null === (FC = this.opened) || void 0 === FC ? void 0 : FC.untilDrawn(CC))
      }
      async untilShown() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilShown) || void 0 === FC ? void 0 : FC.call(CC))
      }
      lastShown() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.lastShown()) && void 0 !== CC ? CC : null
      }
      drawWaitState() {
        var CC, FC, zC;
        return null === this.opened ? {
          opened: "false"
        } : null !== (CC = null === (FC = (zC = this.opened).drawWaitState) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : {}
      }
      cantDraw() {
        var CC, FC, zC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC || null === (zC = FC.cantDraw) || void 0 === zC ? void 0 : zC.call(FC)) && void 0 !== CC && CC
      }
      resize() {
        for (var CC, FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        this.size = zC, null === (CC = this.opened) || void 0 === CC || CC.resize(...zC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    const GC = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(CC) {
        this.host = CC
      }
      setDefaultHost(CC) {
        this.makeDefault = CC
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
      openMob(CC) {
        return new yC(this.current().openMob(CC))
      }
      openPet(CC) {
        return new yC(this.current().openPet(CC))
      }
      openMobLineup(CC) {
        return new yC(this.current().openMobLineup(CC))
      }
      client() {
        return this.current().client
      }
      openCharacter(CC, FC) {
        return new kC(this.current().openCharacter(CC, FC))
      }
    }
  },
  40123: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC.c,
      f: () => cC,
      h: () => IC.d
    });
    var IC = zC(40126);
    class wC {
      constructor() {
        this.client = "wasm"
      }
      open(CC) {
        return zC.e(236).then((() => zC(14047))).then((CC => CC.loadWasmPreviews())).then((() => {
          const FC = IC.d.hostNow();
          if (FC === this) throw new Error("the wasm client's previews set no host");
          return CC(FC)
        }))
      }
      openMob(CC) {
        return this.open((FC => FC.openMob(CC)))
      }
      openPet(CC) {
        return this.open((FC => FC.openPet(CC)))
      }
      openMobLineup(CC) {
        return this.open((FC => FC.openMobLineup(CC)))
      }
      openCharacter(CC, FC) {
        return this.open((zC => zC.openCharacter(CC, FC)))
      }
    }

    function cC(CC) {
      return IC.d.openMobLineup(CC)
    }
    IC.d.setDefaultHost((() => new wC))
  },
  68670: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      FrontlineMvpLineup: () => vC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(40123),
      yC = zC(42914),
      kC = zC(42931),
      GC = zC(1449);
    const vC = (0, IC.memo)((function(CC) {
      let {
        players: FC,
        className: zC
      } = CC;
      const wC = (0, IC.useRef)(null),
        vC = (0, IC.useMemo)((() => FC.map((CC => {
          let {
            cosmetics: FC,
            size: zC,
            heldGun: IC
          } = CC;
          return {
            cosmetics: FC,
            size: zC,
            rR: IC.name,
            animation: IC.aimed ? yC.d : yC.g
          }
        }))), [FC]),
        nC = pC(FC),
        MC = (0, IC.useMemo)((() => ({
          figures: vC,
          shown: nC
        })), [vC, nC]);
      return (0, kC.e)(wC, gC.f, MC), (0, GC.jsx)("div", {
        className: cC()("MobPreview", zC),
        ref: wC
      })
    }));

    function pC(CC) {
      const [FC, zC] = (0, IC.useState)([]);
      return (0, IC.useEffect)((() => {
        zC(CC.map((() => !1)));
        const FC = CC.map(((CC, FC) => {
          let {
            showAfterMs: IC
          } = CC;
          return window.setTimeout((() => {
            zC((CC => CC.map(((CC, zC) => CC || zC === FC))))
          }), IC)
        }));
        return () => {
          for (const CC of FC) window.clearTimeout(CC)
        }
      }), [CC]), FC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);