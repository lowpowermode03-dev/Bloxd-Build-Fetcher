export const id = 285;
export const ids = [285];
export const modules = {
  40041: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      soundManager: () => bU,
      soundVolumes: () => KU
    });
    var EU = aU(14390),
      cU = aU(8734),
      XU = aU(14382),
      dU = aU(40043),
      HU = aU(40056),
      sU = aU(31),
      hU = aU(28),
      DU = aU(40048),
      vU = aU(14398),
      AU = aU(14401),
      nU = aU(14385),
      MU = aU(40052);
    const KU = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class VU {
      constructor(UU, pU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new HU.i, this._volumeMultiplier.setMultiplierType("globalVolume", pU), this._howl = (0, dU.countDecodesAs)(new cU.Howl({
          src: [...(0, EU.u)(UU).src],
          pool: 15
        }), "sound")
      }
      play(UU) {
        if (UU > 1) throw new Error("Volume should be <= 1");
        const pU = hU.e.get("soundOnFromAd") ? UU : 0,
          aU = (0, XU.b)(this._howl, Math.min(1, pU * this._volumeMultiplier.getTotalMultipliedVal())),
          EU = {
            stop: () => {
              var UU;
              return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(aU), EU
            },
            fade: (UU, pU, cU) => {
              var XU;
              return null === (XU = this.liveHowl()) || void 0 === XU || XU.fade(UU, pU, cU, aU), EU
            },
            rate: UU => {
              var pU;
              return null === (pU = this.liveHowl()) || void 0 === pU || pU.rate(UU, aU), EU
            }
          };
        return EU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, XU.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
    }
    const bU = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, sU.n.subscribe("appManagerUpdated|soundVolume", (UU => {
          for (const pU of Object.values(this.stereoSounds)) pU.setGlobalVolume(UU)
        }))
      }
      play(UU, pU) {
        return this.loadSound(this.stereoSounds, UU).play(pU)
      }
      preload(UU) {
        const pU = (0, EU.p)(UU) ? [UU] : (0, EU.x)(UU);
        if (0 === pU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const aU of pU) this.loadSound(this.stereoSounds, aU)
      }
      preloadAtIdle(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AU.f;
        const aU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const cU of aU) this.idlePreloads.add(cU);
        const EU = this.idlePreloadGeneration;
        (0, vU.c)(aU, {
          ...pU,
          Fp: () => EU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (pU) {
              return Promise.reject(pU)
            }
          }
        })
      }
      loadSound(UU, pU) {
        const aU = UU[pU];
        if (aU) return aU;
        const cU = this.makeSound(UU, pU);
        for (const dU of null !== (XU = (0, EU.r)(pU)) && void 0 !== XU ? XU : []) {
          var XU;
          UU[dU] || this.makeSound(UU, dU)
        }
        return cU
      }
      makeSound(UU, pU) {
        (0, nU.h)(pU);
        const aU = new VU(pU, hU.e.get("soundVolume"));
        return UU[pU] = aU, aU
      }
      freeSoundsAfterGame() {
        (0, MU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [UU, pU] of Object.entries(this.stereoSounds)) !DU.d.has((0, EU.h)(UU)) && pU.loaded() && (pU.unloadOnceIdle(), delete this.stereoSounds[UU])
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);