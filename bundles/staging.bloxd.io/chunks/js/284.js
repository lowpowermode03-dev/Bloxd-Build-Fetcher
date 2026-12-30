export const id = 284;
export const ids = [284];
export const modules = {
  39774: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      soundManager: () => VD,
      soundVolumes: () => FD
    });
    var cD = aD(14255),
      mD = aD(8652),
      kD = aD(14245),
      TD = aD(39778),
      vD = aD(39803),
      nD = aD(28),
      sD = aD(25),
      ID = aD(39785),
      uD = aD(14260),
      yD = aD(14264),
      SD = aD(14253),
      CD = aD(39794);
    const FD = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class jD {
      constructor(DD, ED) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vD.e, this._volumeMultiplier.setMultiplierType("globalVolume", ED), this._howl = (0, TD.countDecodesAs)(new mD.Howl({
          src: [...(0, cD.s)(DD).src],
          pool: 15
        }), "sound")
      }
      play(DD) {
        if (DD > 1) throw new Error("Volume should be <= 1");
        const ED = sD.d.get("soundOnFromAd") ? DD : 0,
          aD = (0, kD.c)(this._howl, Math.min(1, ED * this._volumeMultiplier.getTotalMultipliedVal())),
          cD = {
            stop: () => {
              var DD;
              return null === (DD = this.liveHowl()) || void 0 === DD || DD.stop(aD), cD
            },
            fade: (DD, ED, mD) => {
              var kD;
              return null === (kD = this.liveHowl()) || void 0 === kD || kD.fade(DD, ED, mD, aD), cD
            },
            rate: DD => {
              var ED;
              return null === (ED = this.liveHowl()) || void 0 === ED || ED.rate(DD, aD), cD
            }
          };
        return cD
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, kD.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(DD) {
        this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
      }
    }
    const VD = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, nD.l.subscribe("appManagerUpdated|soundVolume", (DD => {
          for (const ED of Object.values(this.stereoSounds)) ED.setGlobalVolume(DD)
        }))
      }
      play(DD, ED) {
        return this.loadSound(this.stereoSounds, DD).play(ED)
      }
      preload(DD) {
        const ED = (0, cD.p)(DD) ? [DD] : (0, cD.u)(DD);
        if (0 === ED.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
        for (const aD of ED) this.loadSound(this.stereoSounds, aD)
      }
      preloadAtIdle(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yD.g;
        const aD = DD.filter((DD => !this.idlePreloads.has(DD)));
        for (const mD of aD) this.idlePreloads.add(mD);
        const cD = this.idlePreloadGeneration;
        (0, uD.d)(aD, {
          ...ED,
          ka: () => cD !== this.idlePreloadGeneration,
          fetchFile: DD => {
            this.idlePreloads.delete(DD);
            try {
              return this.preload(DD), Promise.resolve()
            } catch (ED) {
              return Promise.reject(ED)
            }
          }
        })
      }
      loadSound(DD, ED) {
        const aD = DD[ED];
        if (aD) return aD;
        const mD = this.makeSound(DD, ED);
        for (const TD of null !== (kD = (0, cD.r)(ED)) && void 0 !== kD ? kD : []) {
          var kD;
          DD[TD] || this.makeSound(DD, TD)
        }
        return mD
      }
      makeSound(DD, ED) {
        (0, SD.e)(ED);
        const aD = new jD(ED, sD.d.get("soundVolume"));
        return DD[ED] = aD, aD
      }
      freeSoundsAfterGame() {
        (0, CD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [DD, ED] of Object.entries(this.stereoSounds)) !ID.e.has((0, cD.l)(DD)) && ED.loaded() && (ED.unloadOnceIdle(), delete this.stereoSounds[DD])
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);