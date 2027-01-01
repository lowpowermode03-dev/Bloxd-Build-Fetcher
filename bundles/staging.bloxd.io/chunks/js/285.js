export const id = 285;
export const ids = [285];
export const modules = {
  39734: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      soundManager: () => JC,
      soundVolumes: () => iC
    });
    var IC = zC(14459),
      wC = zC(8789),
      cC = zC(14448),
      gC = zC(39736),
      yC = zC(39748),
      kC = zC(37),
      GC = zC(29),
      vC = zC(39738),
      pC = zC(14467),
      nC = zC(14475),
      MC = zC(14455),
      NC = zC(39740);
    const iC = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class tC {
      constructor(CC, FC) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new yC.h, this._volumeMultiplier.setMultiplierType("globalVolume", FC), this._howl = (0, gC.countDecodesAs)(new wC.Howl({
          src: [...(0, IC.l)(CC).src],
          pool: 15
        }), "sound")
      }
      play(CC) {
        if (CC > 1) throw new Error("Volume should be <= 1");
        const FC = GC.b.get("soundOnFromAd") ? CC : 0,
          zC = (0, cC.e)(this._howl, Math.min(1, FC * this._volumeMultiplier.getTotalMultipliedVal())),
          IC = {
            stop: () => {
              var CC;
              return null === (CC = this.liveHowl()) || void 0 === CC || CC.stop(zC), IC
            },
            fade: (CC, FC, wC) => {
              var cC;
              return null === (cC = this.liveHowl()) || void 0 === cC || cC.fade(CC, FC, wC, zC), IC
            },
            rate: CC => {
              var FC;
              return null === (FC = this.liveHowl()) || void 0 === FC || FC.rate(CC, zC), IC
            }
          };
        return IC
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, cC.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(CC) {
        this._volumeMultiplier.setMultiplierType("globalVolume", CC), this._howl.volume(CC)
      }
    }
    const JC = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, kC.k.subscribe("appManagerUpdated|soundVolume", (CC => {
          for (const FC of Object.values(this.stereoSounds)) FC.setGlobalVolume(CC)
        }))
      }
      play(CC, FC) {
        return this.loadSound(this.stereoSounds, CC).play(FC)
      }
      preload(CC) {
        const FC = (0, IC.i)(CC) ? [CC] : (0, IC.p)(CC);
        if (0 === FC.length) throw new Error(`Invalid sound name ${CC} (no sound has it or starts with it)`);
        for (const zC of FC) this.loadSound(this.stereoSounds, zC)
      }
      preloadAtIdle(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nC.g;
        const zC = CC.filter((CC => !this.idlePreloads.has(CC)));
        for (const wC of zC) this.idlePreloads.add(wC);
        const IC = this.idlePreloadGeneration;
        (0, pC.b)(zC, {
          ...FC,
          EF: () => IC !== this.idlePreloadGeneration,
          fetchFile: CC => {
            this.idlePreloads.delete(CC);
            try {
              return this.preload(CC), Promise.resolve()
            } catch (FC) {
              return Promise.reject(FC)
            }
          }
        })
      }
      loadSound(CC, FC) {
        const zC = CC[FC];
        if (zC) return zC;
        const wC = this.makeSound(CC, FC);
        for (const gC of null !== (cC = (0, IC.j)(FC)) && void 0 !== cC ? cC : []) {
          var cC;
          CC[gC] || this.makeSound(CC, gC)
        }
        return wC
      }
      makeSound(CC, FC) {
        (0, MC.h)(FC);
        const zC = new tC(FC, GC.b.get("soundVolume"));
        return CC[FC] = zC, zC
      }
      freeSoundsAfterGame() {
        (0, NC.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [CC, FC] of Object.entries(this.stereoSounds)) !vC.e.has((0, IC.d)(CC)) && FC.loaded() && (FC.unloadOnceIdle(), delete this.stereoSounds[CC])
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);