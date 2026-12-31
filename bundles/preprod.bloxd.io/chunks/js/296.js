export const id = 296;
export const ids = [296];
export const modules = {
  43197: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => XU
    });
    var EU = aU(76),
      cU = aU(6508);

    function XU(UU, pU, aU) {
      const XU = (0, EU.useRef)(null),
        {
          width: dU,
          height: HU
        } = (0, cU.e)(UU);
      (0, EU.useEffect)((() => {
        const aU = pU(UU.current);
        return XU.current = aU, () => {
          aU.close(), XU.current = null
        }
      }), [UU, pU]), (0, EU.useEffect)((() => {
        dU <= 0 || HU <= 0 || XU.current.resize(dU, HU)
      }), [dU, HU]), (0, EU.useEffect)((() => {
        XU.current.show(aU)
      }), [aU])
    }
  },
  43181: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU,
      g: () => vU,
      i: () => sU
    });
    var EU = aU(43191),
      cU = aU(43185);

    function XU(UU, pU) {
      let [aU, EU, cU] = UU;
      return [0, .5, 1].map((UU => ({
        timeFraction: UU,
        rotation: {
          Kc: "catmull-rom-spline",
          point: [aU, EU, cU + (.5 === UU ? pU : 0)]
        }
      })))
    }

    function dU(UU, pU, aU) {
      return {
        Dc: 3200,
        loop: !0,
        Ac: {
          Root: {
            timeline: [0, .5, 1].map((UU => ({
              timeFraction: UU,
              position: {
                Kc: "catmull-rom-spline",
                point: [0, .5 === UU ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((UU => ({
              timeFraction: UU,
              rotation: {
                Kc: "catmull-rom-spline",
                point: [0, .25 === UU ? .12 : .75 === UU ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: XU(UU, aU)
          },
          ArmRightMesh: {
            timeline: XU(pU, -aU)
          }
        }
      }
    }
    const HU = dU([0, 0, 0], [0, 0, 0], .07),
      sU = (0, cU.e)((0, EU.d)(HU), "mobIdle"),
      hU = dU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      DU = dU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      vU = (0, cU.e)((0, EU.d)(hU), "gunReady"),
      AU = (0, cU.e)((0, EU.d)(DU), "gunAimed")
  },
  40435: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      h: () => hU
    });
    var EU = aU(2125),
      cU = aU(3828);

    function XU(UU) {
      var pU;
      return {
        ...cU.b.store,
        yaw: cU.b.store.yaw + (null !== (pU = EU.c[UU].previewYaw) && void 0 !== pU ? pU : 0)
      }
    }

    function dU(UU, pU) {
      UU instanceof Promise ? UU.then(pU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : pU(UU)
    }
    class HU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, dU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var pU;
        this.view = UU, null === (pU = this.opened) || void 0 === pU || pU.show(UU)
      }
      resize(UU, pU) {
        var aU;
        this.size = {
          width: UU,
          height: pU
        }, null === (aU = this.opened) || void 0 === aU || aU.resize(UU, pU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class sU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), dU(UU, (UU => {
          if (this.closed) UU.close();
          else {
            this.opened = UU, null !== this.size && UU.resize(...this.size);
            for (const [pU, aU] of this.cosmetics) UU.setCosmetic(pU, aU);
            null !== this.armour && UU.setArmour(this.armour), this.still && UU.setStill(!0), this.sceneShown && UU.showScene(!0), this.parked && UU.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, pU) {
        var aU;
        this.cosmetics.set(UU, pU), null === (aU = this.opened) || void 0 === aU || aU.setCosmetic(UU, pU)
      }
      setNametag(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setNametag(UU)
      }
      async untilNametagSet() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilNametagSet) || void 0 === pU ? void 0 : pU.call(UU))
      }
      playEmote(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.playEmote(UU)
      }
      setArmour(UU) {
        var pU;
        this.armour = UU, null === (pU = this.opened) || void 0 === pU || pU.setArmour(UU)
      }
      showScene(UU) {
        var pU;
        this.sceneShown = UU, null === (pU = this.opened) || void 0 === pU || pU.showScene(UU)
      }
      setParked(UU) {
        var pU;
        this.parked = UU, null === (pU = this.opened) || void 0 === pU || pU.setParked(UU)
      }
      setStill(UU) {
        var pU;
        this.still = UU, null === (pU = this.opened) || void 0 === pU || pU.setStill(UU)
      }
      setOrbit(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      setZoom(UU) {
        var pU;
        null === (pU = this.opened) || void 0 === pU || pU.setZoom(UU)
      }
      async untilDrawn(UU) {
        var pU;
        await this.ready, await (null === (pU = this.opened) || void 0 === pU ? void 0 : pU.untilDrawn(UU))
      }
      async untilShown() {
        var UU, pU;
        await this.ready, await (null === (UU = this.opened) || void 0 === UU || null === (pU = UU.untilShown) || void 0 === pU ? void 0 : pU.call(UU))
      }
      lastShown() {
        var UU, pU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU ? void 0 : pU.lastShown()) && void 0 !== UU ? UU : null
      }
      drawWaitState() {
        var UU, pU, aU;
        return null === this.opened ? {
          opened: "false"
        } : null !== (UU = null === (pU = (aU = this.opened).drawWaitState) || void 0 === pU ? void 0 : pU.call(aU)) && void 0 !== UU ? UU : {}
      }
      cantDraw() {
        var UU, pU, aU;
        return null !== (UU = null === (pU = this.opened) || void 0 === pU || null === (aU = pU.cantDraw) || void 0 === aU ? void 0 : aU.call(pU)) && void 0 !== UU && UU
      }
      resize() {
        for (var UU, pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
        this.size = aU, null === (UU = this.opened) || void 0 === UU || UU.resize(...aU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const hU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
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
      openMob(UU) {
        return new HU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new HU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new HU(this.current().openMobLineup(UU))
      }
      client() {
        return this.current().client
      }
      openCharacter(UU, pU) {
        return new sU(this.current().openCharacter(UU, pU))
      }
    }
  },
  40427: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU.e,
      f: () => XU,
      g: () => EU.h
    });
    var EU = aU(40435);
    class cU {
      constructor() {
        this.client = "wasm"
      }
      open(UU) {
        return aU.e(236).then((() => aU(14034))).then((UU => UU.loadWasmPreviews())).then((() => {
          const pU = EU.h.hostNow();
          if (pU === this) throw new Error("the wasm client's previews set no host");
          return UU(pU)
        }))
      }
      openMob(UU) {
        return this.open((pU => pU.openMob(UU)))
      }
      openPet(UU) {
        return this.open((pU => pU.openPet(UU)))
      }
      openMobLineup(UU) {
        return this.open((pU => pU.openMobLineup(UU)))
      }
      openCharacter(UU, pU) {
        return this.open((aU => aU.openCharacter(UU, pU)))
      }
    }

    function XU(UU) {
      return EU.h.openMobLineup(UU)
    }
    EU.h.setDefaultHost((() => new cU))
  },
  69404: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      FrontlineMvpLineup: () => DU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(40427),
      HU = aU(43181),
      sU = aU(43197),
      hU = aU(1455);
    const DU = (0, EU.memo)((function(UU) {
      let {
        players: pU,
        className: aU
      } = UU;
      const cU = (0, EU.useRef)(null),
        DU = (0, EU.useMemo)((() => pU.map((UU => {
          let {
            cosmetics: pU,
            size: aU,
            heldGun: EU
          } = UU;
          return {
            cosmetics: pU,
            size: aU,
            oR: EU.name,
            animation: EU.aimed ? HU.c : HU.g
          }
        }))), [pU]),
        AU = vU(pU),
        nU = (0, EU.useMemo)((() => ({
          figures: DU,
          shown: AU
        })), [DU, AU]);
      return (0, sU.d)(cU, dU.f, nU), (0, hU.jsx)("div", {
        className: XU()("MobPreview", aU),
        ref: cU
      })
    }));

    function vU(UU) {
      const [pU, aU] = (0, EU.useState)([]);
      return (0, EU.useEffect)((() => {
        aU(UU.map((() => !1)));
        const pU = UU.map(((UU, pU) => {
          let {
            showAfterMs: EU
          } = UU;
          return window.setTimeout((() => {
            aU((UU => UU.map(((UU, aU) => UU || aU === pU))))
          }), EU)
        }));
        return () => {
          for (const UU of pU) window.clearTimeout(UU)
        }
      }), [UU]), pU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);