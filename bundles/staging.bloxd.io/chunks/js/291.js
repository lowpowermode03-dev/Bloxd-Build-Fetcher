export const id = 291;
export const ids = [291];
export const modules = {
  42698: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ
    });
    var aZ = QZ(74),
      sZ = QZ(6141);

    function GZ(ZZ, fZ, QZ) {
      const GZ = (0, aZ.useRef)(null),
        {
          width: pZ,
          height: yZ
        } = (0, sZ.b)(ZZ);
      (0, aZ.useEffect)((() => {
        const QZ = fZ(ZZ.current);
        return GZ.current = QZ, () => {
          QZ.close(), GZ.current = null
        }
      }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
        pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
      }), [pZ, yZ]), (0, aZ.useEffect)((() => {
        GZ.current.show(QZ)
      }), [QZ])
    }
  },
  42682: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => CZ,
      f: () => IZ,
      g: () => rZ
    });
    var aZ = QZ(42695),
      sZ = QZ(42688);

    function GZ(ZZ, fZ) {
      let [QZ, aZ, sZ] = ZZ;
      return [0, .5, 1].map((ZZ => ({
        timeFraction: ZZ,
        rotation: {
          hG: "catmull-rom-spline",
          point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
        }
      })))
    }

    function pZ(ZZ, fZ, QZ) {
      return {
        KG: 3200,
        loop: !0,
        uG: {
          Root: {
            timeline: [0, .5, 1].map((ZZ => ({
              timeFraction: ZZ,
              position: {
                hG: "catmull-rom-spline",
                point: [0, .5 === ZZ ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ZZ => ({
              timeFraction: ZZ,
              rotation: {
                hG: "catmull-rom-spline",
                point: [0, .25 === ZZ ? .12 : .75 === ZZ ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: GZ(ZZ, QZ)
          },
          ArmRightMesh: {
            timeline: GZ(fZ, -QZ)
          }
        }
      }
    }
    const yZ = pZ([0, 0, 0], [0, 0, 0], .07),
      rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
      NZ = pZ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      gZ = pZ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
      CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
  },
  39902: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => NZ
    });
    var aZ = QZ(2017),
      sZ = QZ(4822);

    function GZ(ZZ) {
      var fZ;
      return {
        ...sZ.c.store,
        yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
      }
    }

    function pZ(ZZ, fZ) {
      ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
        console.error("Couldn't open the preview", ZZ)
      })) : fZ(ZZ)
    }
    class yZ {
      constructor(ZZ) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
          this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
        }))
      }
      show(ZZ) {
        var fZ;
        this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
      }
      resize(ZZ, fZ) {
        var QZ;
        this.size = {
          width: ZZ,
          height: fZ
        }, null === (QZ = this.opened) || void 0 === QZ || QZ.resize(ZZ, fZ)
      }
      close() {
        var ZZ;
        this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
      }
    }
    class rZ {
      constructor(ZZ) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
          if (this.closed) ZZ.close();
          else {
            this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
            for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
            null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
      }
      setCosmetic(ZZ, fZ) {
        var QZ;
        this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
      }
      setNametag(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
      }
      playEmote(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
      }
      setArmour(ZZ) {
        var fZ;
        this.armour = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setArmour(ZZ)
      }
      showScene(ZZ) {
        var fZ;
        this.sceneShown = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.showScene(ZZ)
      }
      setParked(ZZ) {
        var fZ;
        this.parked = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setParked(ZZ)
      }
      setStill(ZZ) {
        var fZ;
        this.still = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setStill(ZZ)
      }
      setOrbit(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setOrbit(ZZ)
      }
      resetCamera() {
        var ZZ;
        null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resetCamera()
      }
      setZoom(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setZoom(ZZ)
      }
      async untilDrawn(ZZ) {
        var fZ;
        await this.ready, await (null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.untilDrawn(ZZ))
      }
      async untilShown() {
        var ZZ, fZ;
        await this.ready, await (null === (ZZ = this.opened) || void 0 === ZZ || null === (fZ = ZZ.untilShown) || void 0 === fZ ? void 0 : fZ.call(ZZ))
      }
      lastShown() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
      }
      drawWaitState() {
        var ZZ, fZ, QZ;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
      }
      cantDraw() {
        var ZZ, fZ, QZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ || null === (QZ = fZ.cantDraw) || void 0 === QZ ? void 0 : QZ.call(fZ)) && void 0 !== ZZ && ZZ
      }
      resize() {
        for (var ZZ, fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        this.size = QZ, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resize(...QZ)
      }
      close() {
        var ZZ;
        this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
      }
    }
    const NZ = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ZZ) {
        this.host = ZZ
      }
      setDefaultHost(ZZ) {
        this.makeDefault = ZZ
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
      openMob(ZZ) {
        return new yZ(this.current().openMob(ZZ))
      }
      openPet(ZZ) {
        return new yZ(this.current().openPet(ZZ))
      }
      openMobLineup(ZZ) {
        return new yZ(this.current().openMobLineup(ZZ))
      }
      client() {
        return this.current().client
      }
      openCharacter(ZZ, fZ) {
        return new rZ(this.current().openCharacter(ZZ, fZ))
      }
    }
  },
  39895: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ.d,
      g: () => GZ,
      j: () => aZ.h
    });
    var aZ = QZ(39902);
    class sZ {
      constructor() {
        this.client = "wasm"
      }
      open(ZZ) {
        return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
          const fZ = aZ.h.hostNow();
          if (fZ === this) throw new Error("the wasm client's previews set no host");
          return ZZ(fZ)
        }))
      }
      openMob(ZZ) {
        return this.open((fZ => fZ.openMob(ZZ)))
      }
      openPet(ZZ) {
        return this.open((fZ => fZ.openPet(ZZ)))
      }
      openMobLineup(ZZ) {
        return this.open((fZ => fZ.openMobLineup(ZZ)))
      }
      openCharacter(ZZ, fZ) {
        return this.open((QZ => QZ.openCharacter(ZZ, fZ)))
      }
    }

    function GZ(ZZ) {
      return aZ.h.openMobLineup(ZZ)
    }
    aZ.h.setDefaultHost((() => new sZ))
  },
  68812: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      FrontlineMvpLineup: () => gZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(39895),
      yZ = QZ(42682),
      rZ = QZ(42698),
      NZ = QZ(1395);
    const gZ = (0, aZ.memo)((function(ZZ) {
      let {
        players: fZ,
        className: QZ
      } = ZZ;
      const sZ = (0, aZ.useRef)(null),
        gZ = (0, aZ.useMemo)((() => fZ.map((ZZ => {
          let {
            cosmetics: fZ,
            size: QZ,
            heldGun: aZ
          } = ZZ;
          return {
            cosmetics: fZ,
            size: QZ,
            WH: aZ.name,
            animation: aZ.aimed ? yZ.d : yZ.f
          }
        }))), [fZ]),
        IZ = function(ZZ) {
          const [fZ, QZ] = (0, aZ.useState)([]);
          return (0, aZ.useEffect)((() => {
            QZ(ZZ.map((() => !1)));
            const fZ = ZZ.map(((ZZ, fZ) => {
              let {
                showAfterMs: aZ
              } = ZZ;
              return window.setTimeout((() => {
                QZ((ZZ => ZZ.map(((ZZ, QZ) => ZZ || QZ === fZ))))
              }), aZ)
            }));
            return () => {
              for (const ZZ of fZ) window.clearTimeout(ZZ)
            }
          }), [ZZ]), fZ
        }(fZ),
        CZ = (0, aZ.useMemo)((() => ({
          figures: gZ,
          shown: IZ
        })), [gZ, IZ]);
      return (0, rZ.e)(sZ, pZ.g, CZ), (0, NZ.jsx)("div", {
        className: GZ()("MobPreview", QZ),
        ref: sZ
      })
    }))
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);