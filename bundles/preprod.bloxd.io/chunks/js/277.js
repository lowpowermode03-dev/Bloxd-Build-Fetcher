export const id = 277;
export const ids = [277];
export const modules = {
  38965: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      soundManager: () => gV,
      soundVolumes: () => RV
    });
    var kV = FV(13507),
      iV = FV(7941),
      lV = FV(13505),
      fV = FV(38968),
      KV = FV(39006),
      yV = FV(27),
      IV = FV(21),
      dV = FV(38974),
      XV = FV(38976),
      MV = FV(38978),
      LV = FV(38986),
      jV = FV(39001);
    const RV = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class eV {
      constructor(VV, GV) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
          src: [...(0, kV.v)(VV).src],
          pool: 15
        }), "sound")
      }
      play() {
        const VV = this._howl.play(lV.d);
        (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
        const GV = {
          stop: () => {
            var FV;
            return null === (FV = this.liveHowl()) || void 0 === FV || FV.stop(VV), GV
          },
          fade: (FV, kV, iV) => {
            var lV;
            return null === (lV = this.liveHowl()) || void 0 === lV || lV.fade(FV, kV, iV, VV), GV
          },
          rate: FV => {
            var kV;
            return null === (kV = this.liveHowl()) || void 0 === kV || kV.rate(FV, VV), GV
          },
          setRelativeVolume: FV => {
            if (FV > 1) throw new Error("Volume should be <= 1");
            const kV = IV.e.get("soundOnFromAd") ? FV : 0,
              iV = this.liveHowl();
            return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
          }
        };
        return GV
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, lV.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(VV) {
        this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
      }
    }
    const gV = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yV.i.subscribe("appManagerUpdated|soundVolume", (VV => {
          for (const GV of Object.values(this.stereoSounds)) GV.setGlobalVolume(VV)
        }))
      }
      play(VV, GV) {
        const FV = this.loadSound(this.stereoSounds, VV).play();
        return FV.setRelativeVolume(GV), FV
      }
      preload(VV) {
        const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
        if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
        for (const FV of GV) this.loadSound(this.stereoSounds, FV)
      }
      preloadAtIdle(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
        const FV = VV.filter((VV => !this.idlePreloads.has(VV)));
        for (const iV of FV) this.idlePreloads.add(iV);
        const kV = this.idlePreloadGeneration;
        (0, XV.b)(FV, {
          ...GV,
          uG: () => kV !== this.idlePreloadGeneration,
          fetchFile: VV => {
            this.idlePreloads.delete(VV);
            try {
              return this.preload(VV), Promise.resolve()
            } catch (GV) {
              return Promise.reject(GV)
            }
          }
        })
      }
      loadSound(VV, GV) {
        const FV = VV[GV];
        if (FV) return FV;
        const iV = this.makeSound(VV, GV);
        for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
          var lV;
          VV[fV] || this.makeSound(VV, fV)
        }
        return iV
      }
      makeSound(VV, GV) {
        (0, LV.e)(GV);
        const FV = new eV(GV, IV.e.get("soundVolume"));
        return VV[GV] = FV, FV
      }
      freeSoundsAfterGame() {
        (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);