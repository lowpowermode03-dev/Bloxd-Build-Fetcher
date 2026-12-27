export const id = 280;
export const ids = [280];
export const modules = {
  39528: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      soundManager: () => zZ,
      soundVolumes: () => uZ
    });
    var aZ = QZ(13968),
      sZ = QZ(8451),
      GZ = QZ(13962),
      pZ = QZ(39533),
      yZ = QZ(39577),
      rZ = QZ(23),
      NZ = QZ(20),
      gZ = QZ(39538),
      IZ = QZ(39545),
      CZ = QZ(39554),
      KZ = QZ(39564),
      vZ = QZ(39569);
    const uZ = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class qZ {
      constructor(ZZ, fZ) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yZ.e, this._volumeMultiplier.setMultiplierType("globalVolume", fZ), this._howl = (0, pZ.countDecodesAs)(new sZ.Howl({
          src: [...(0, aZ.q)(ZZ).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ZZ = this._howl.play(GZ.b);
        (0, GZ.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ZZ);
        const fZ = {
          stop: () => {
            var QZ;
            return null === (QZ = this.liveHowl()) || void 0 === QZ || QZ.stop(ZZ), fZ
          },
          fade: (QZ, aZ, sZ) => {
            var GZ;
            return null === (GZ = this.liveHowl()) || void 0 === GZ || GZ.fade(QZ, aZ, sZ, ZZ), fZ
          },
          rate: QZ => {
            var aZ;
            return null === (aZ = this.liveHowl()) || void 0 === aZ || aZ.rate(QZ, ZZ), fZ
          },
          setRelativeVolume: QZ => {
            if (QZ > 1) throw new Error("Volume should be <= 1");
            const aZ = NZ.e.get("soundOnFromAd") ? QZ : 0,
              sZ = this.liveHowl();
            return sZ && (0, GZ.f)(sZ, Math.min(1, aZ * this._volumeMultiplier.getTotalMultipliedVal()), ZZ), fZ
          }
        };
        return fZ
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, GZ.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ZZ) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ZZ), this._howl.volume(ZZ)
      }
    }
    const zZ = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rZ.l.subscribe("appManagerUpdated|soundVolume", (ZZ => {
          for (const fZ of Object.values(this.stereoSounds)) fZ.setGlobalVolume(ZZ)
        }))
      }
      play(ZZ, fZ) {
        const QZ = this.loadSound(this.stereoSounds, ZZ).play();
        return QZ.setRelativeVolume(fZ), QZ
      }
      preload(ZZ) {
        const fZ = (0, aZ.m)(ZZ) ? [ZZ] : (0, aZ.r)(ZZ);
        if (0 === fZ.length) throw new Error(`Invalid sound name ${ZZ} (no sound has it or starts with it)`);
        for (const QZ of fZ) this.loadSound(this.stereoSounds, QZ)
      }
      preloadAtIdle(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ.f;
        const QZ = ZZ.filter((ZZ => !this.idlePreloads.has(ZZ)));
        for (const sZ of QZ) this.idlePreloads.add(sZ);
        const aZ = this.idlePreloadGeneration;
        (0, IZ.b)(QZ, {
          ...fZ,
          GZ: () => aZ !== this.idlePreloadGeneration,
          fetchFile: ZZ => {
            this.idlePreloads.delete(ZZ);
            try {
              return this.preload(ZZ), Promise.resolve()
            } catch (fZ) {
              return Promise.reject(fZ)
            }
          }
        })
      }
      loadSound(ZZ, fZ) {
        const QZ = ZZ[fZ];
        if (QZ) return QZ;
        const sZ = this.makeSound(ZZ, fZ);
        for (const pZ of null !== (GZ = (0, aZ.n)(fZ)) && void 0 !== GZ ? GZ : []) {
          var GZ;
          ZZ[pZ] || this.makeSound(ZZ, pZ)
        }
        return sZ
      }
      makeSound(ZZ, fZ) {
        (0, KZ.c)(fZ);
        const QZ = new qZ(fZ, NZ.e.get("soundVolume"));
        return ZZ[fZ] = QZ, QZ
      }
      freeSoundsAfterGame() {
        (0, vZ.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ZZ, fZ] of Object.entries(this.stereoSounds)) !gZ.d.has((0, aZ.h)(ZZ)) && fZ.loaded() && (fZ.unloadOnceIdle(), delete this.stereoSounds[ZZ])
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);