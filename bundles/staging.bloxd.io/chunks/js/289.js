export const id = 289;
export const ids = [289];
export const modules = {
  42065: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV
    });
    var kV = FV(76),
      iV = FV(5753);

    function lV(VV, GV, FV) {
      const lV = (0, kV.useRef)(null),
        {
          width: fV,
          height: KV
        } = (0, iV.d)(VV);
      (0, kV.useEffect)((() => {
        const FV = GV(VV.current);
        return lV.current = FV, () => {
          FV.close(), lV.current = null
        }
      }), [VV, GV]), (0, kV.useEffect)((() => {
        fV <= 0 || KV <= 0 || lV.current.resize(fV, KV)
      }), [fV, KV]), (0, kV.useEffect)((() => {
        lV.current.show(FV)
      }), [FV])
    }
  },
  42049: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV,
      f: () => XV,
      g: () => yV
    });
    var kV = FV(42060),
      iV = FV(42055);

    function lV(VV, GV) {
      let [FV, kV, iV] = VV;
      return [0, .5, 1].map((VV => ({
        timeFraction: VV,
        rotation: {
          xV: "catmull-rom-spline",
          point: [FV, kV, iV + (.5 === VV ? GV : 0)]
        }
      })))
    }

    function fV(VV, GV, FV) {
      return {
        vV: 3200,
        loop: !0,
        PV: {
          Root: {
            timeline: [0, .5, 1].map((VV => ({
              timeFraction: VV,
              position: {
                xV: "catmull-rom-spline",
                point: [0, .5 === VV ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((VV => ({
              timeFraction: VV,
              rotation: {
                xV: "catmull-rom-spline",
                point: [0, .25 === VV ? .12 : .75 === VV ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: lV(VV, FV)
          },
          ArmRightMesh: {
            timeline: lV(GV, -FV)
          }
        }
      }
    }
    const KV = fV([0, 0, 0], [0, 0, 0], .07),
      yV = (0, iV.d)((0, kV.e)(KV), "mobIdle"),
      IV = fV([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      dV = fV([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      XV = (0, iV.d)((0, kV.e)(IV), "gunReady"),
      MV = (0, iV.d)((0, kV.e)(dV), "gunAimed")
  },
  39353: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      c: () => IV
    });
    var kV = FV(2099),
      iV = FV(4554);

    function lV(VV) {
      var GV;
      return {
        ...iV.e.store,
        yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
      }
    }

    function fV(VV, GV) {
      VV instanceof Promise ? VV.then(GV).catch((VV => {
        console.error("Couldn't open the preview", VV)
      })) : GV(VV)
    }
    class KV {
      constructor(VV) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, fV(VV, (VV => {
          this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
        }))
      }
      show(VV) {
        var GV;
        this.view = VV, null === (GV = this.opened) || void 0 === GV || GV.show(VV)
      }
      resize(VV, GV) {
        var FV;
        this.size = {
          width: VV,
          height: GV
        }, null === (FV = this.opened) || void 0 === FV || FV.resize(VV, GV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    class yV {
      constructor(VV) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), fV(VV, (VV => {
          if (this.closed) VV.close();
          else {
            this.opened = VV, null !== this.size && VV.resize(...this.size);
            for (const [GV, FV] of this.cosmetics) VV.setCosmetic(GV, FV);
            null !== this.armour && VV.setArmour(this.armour), this.still && VV.setStill(!0), this.sceneShown && VV.showScene(!0), this.parked && VV.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var VV, GV;
        return null !== (VV = null === (GV = this.opened) || void 0 === GV ? void 0 : GV.isReady()) && void 0 !== VV && VV
      }
      setCosmetic(VV, GV) {
        var FV;
        this.cosmetics.set(VV, GV), null === (FV = this.opened) || void 0 === FV || FV.setCosmetic(VV, GV)
      }
      setNametag(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setNametag(VV)
      }
      playEmote(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.playEmote(VV)
      }
      setArmour(VV) {
        var GV;
        this.armour = VV, null === (GV = this.opened) || void 0 === GV || GV.setArmour(VV)
      }
      showScene(VV) {
        var GV;
        this.sceneShown = VV, null === (GV = this.opened) || void 0 === GV || GV.showScene(VV)
      }
      setParked(VV) {
        var GV;
        this.parked = VV, null === (GV = this.opened) || void 0 === GV || GV.setParked(VV)
      }
      setStill(VV) {
        var GV;
        this.still = VV, null === (GV = this.opened) || void 0 === GV || GV.setStill(VV)
      }
      setOrbit(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setOrbit(VV)
      }
      resetCamera() {
        var VV;
        null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
      }
      setZoom(VV) {
        var GV;
        null === (GV = this.opened) || void 0 === GV || GV.setZoom(VV)
      }
      async untilDrawn(VV) {
        var GV;
        await this.ready, await (null === (GV = this.opened) || void 0 === GV ? void 0 : GV.untilDrawn(VV))
      }
      async untilShown() {
        var VV, GV;
        await this.ready, await (null === (VV = this.opened) || void 0 === VV || null === (GV = VV.untilShown) || void 0 === GV ? void 0 : GV.call(VV))
      }
      drawWaitState() {
        var VV, GV, FV;
        return null === this.opened ? {
          opened: "false"
        } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
      }
      cantDraw() {
        var VV, GV, FV;
        return null !== (VV = null === (GV = this.opened) || void 0 === GV || null === (FV = GV.cantDraw) || void 0 === FV ? void 0 : FV.call(GV)) && void 0 !== VV && VV
      }
      resize() {
        for (var VV, GV = arguments.length, FV = new Array(GV), kV = 0; kV < GV; kV++) FV[kV] = arguments[kV];
        this.size = FV, null === (VV = this.opened) || void 0 === VV || VV.resize(...FV)
      }
      close() {
        var VV;
        this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
      }
    }
    const IV = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(VV) {
        this.host = VV
      }
      setDefaultHost(VV) {
        this.makeDefault = VV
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
      openMob(VV) {
        return new KV(this.current().openMob(VV))
      }
      openPet(VV) {
        return new KV(this.current().openPet(VV))
      }
      openMobLineup(VV) {
        return new KV(this.current().openMobLineup(VV))
      }
      client() {
        return this.current().client
      }
      openCharacter(VV, GV) {
        return new yV(this.current().openCharacter(VV, GV))
      }
    }
  },
  39350: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV.b,
      e: () => lV,
      f: () => kV.c
    });
    var kV = FV(39353);
    class iV {
      constructor() {
        this.client = "wasm"
      }
      open(VV) {
        return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
          const GV = kV.c.hostNow();
          if (GV === this) throw new Error("the wasm client's previews set no host");
          return VV(GV)
        }))
      }
      openMob(VV) {
        return this.open((GV => GV.openMob(VV)))
      }
      openPet(VV) {
        return this.open((GV => GV.openPet(VV)))
      }
      openMobLineup(VV) {
        return this.open((GV => GV.openMobLineup(VV)))
      }
      openCharacter(VV, GV) {
        return this.open((FV => FV.openCharacter(VV, GV)))
      }
    }

    function lV(VV) {
      return kV.c.openMobLineup(VV)
    }
    kV.c.setDefaultHost((() => new iV))
  },
  67917: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      FrontlineMvpLineup: () => dV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(39350),
      KV = FV(42049),
      yV = FV(42065),
      IV = FV(1444);
    const dV = (0, kV.memo)((function(VV) {
      let {
        players: GV,
        className: FV
      } = VV;
      const iV = (0, kV.useRef)(null),
        dV = (0, kV.useMemo)((() => GV.map((VV => {
          let {
            cosmetics: GV,
            size: FV,
            heldGun: kV
          } = VV;
          return {
            cosmetics: GV,
            size: FV,
            PD: kV.name,
            animation: kV.aimed ? KV.d : KV.f
          }
        }))), [GV]),
        XV = function(VV) {
          const [GV, FV] = (0, kV.useState)([]);
          return (0, kV.useEffect)((() => {
            FV(VV.map((() => !1)));
            const GV = VV.map(((VV, GV) => {
              let {
                showAfterMs: kV
              } = VV;
              return window.setTimeout((() => {
                FV((VV => VV.map(((VV, FV) => VV || FV === GV))))
              }), kV)
            }));
            return () => {
              for (const VV of GV) window.clearTimeout(VV)
            }
          }), [VV]), GV
        }(GV),
        MV = (0, kV.useMemo)((() => ({
          figures: dV,
          shown: XV
        })), [dV, XV]);
      return (0, yV.e)(iV, fV.e, MV), (0, IV.jsx)("div", {
        className: lV()("MobPreview", FV),
        ref: iV
      })
    }))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);