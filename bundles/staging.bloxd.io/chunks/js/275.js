export const id = 275;
export const ids = [275];
export const modules = {
  38881: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      soundManager: () => BI,
      soundVolumes: () => cI
    });
    var AI = eI(13280),
      XI = eI(7735),
      aI = eI(13274),
      KI = eI(38887),
      SI = eI(38941),
      fI = eI(29),
      GI = eI(26),
      uI = eI(38895),
      yI = eI(38901),
      TI = eI(38909),
      HI = eI(38925),
      vI = eI(38933);
    const cI = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class JI {
      constructor(II, LI) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new SI.g, this._volumeMultiplier.setMultiplierType("globalVolume", LI), this._howl = (0, KI.countDecodesAs)(new XI.Howl({
          src: [...(0, AI.u)(II).src],
          pool: 15
        }), "sound")
      }
      play() {
        const II = this._howl.play(aI.c);
        (0, aI.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), II);
        const LI = {
          stop: () => {
            var eI;
            return null === (eI = this.liveHowl()) || void 0 === eI || eI.stop(II), LI
          },
          fade: (eI, AI, XI) => {
            var aI;
            return null === (aI = this.liveHowl()) || void 0 === aI || aI.fade(eI, AI, XI, II), LI
          },
          rate: eI => {
            var AI;
            return null === (AI = this.liveHowl()) || void 0 === AI || AI.rate(eI, II), LI
          },
          setRelativeVolume: eI => {
            if (eI > 1) throw new Error("Volume should be <= 1");
            const AI = GI.e.get("soundOnFromAd") ? eI : 0,
              XI = this.liveHowl();
            return XI && (0, aI.d)(XI, Math.min(1, AI * this._volumeMultiplier.getTotalMultipliedVal()), II), LI
          }
        };
        return LI
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, aI.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(II) {
        this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
      }
    }
    const BI = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, fI.i.subscribe("appManagerUpdated|soundVolume", (II => {
          for (const LI of Object.values(this.stereoSounds)) LI.setGlobalVolume(II)
        }))
      }
      play(II, LI) {
        const eI = this.loadSound(this.stereoSounds, II).play();
        return eI.setRelativeVolume(LI), eI
      }
      preload(II) {
        const LI = (0, AI.o)(II) ? [II] : (0, AI.v)(II);
        if (0 === LI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
        for (const eI of LI) this.loadSound(this.stereoSounds, eI)
      }
      preloadAtIdle(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI.g;
        const eI = II.filter((II => !this.idlePreloads.has(II)));
        for (const XI of eI) this.idlePreloads.add(XI);
        const AI = this.idlePreloadGeneration;
        (0, yI.b)(eI, {
          ...LI,
          VL: () => AI !== this.idlePreloadGeneration,
          fetchFile: II => {
            this.idlePreloads.delete(II);
            try {
              return this.preload(II), Promise.resolve()
            } catch (LI) {
              return Promise.reject(LI)
            }
          }
        })
      }
      loadSound(II, LI) {
        const eI = II[LI];
        if (eI) return eI;
        const XI = this.makeSound(II, LI);
        for (const KI of null !== (aI = (0, AI.r)(LI)) && void 0 !== aI ? aI : []) {
          var aI;
          II[KI] || this.makeSound(II, KI)
        }
        return XI
      }
      makeSound(II, LI) {
        (0, HI.e)(LI);
        const eI = new JI(LI, GI.e.get("soundVolume"));
        return II[LI] = eI, eI
      }
      freeSoundsAfterGame() {
        (0, vI.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [II, LI] of Object.entries(this.stereoSounds)) !uI.d.has((0, AI.i)(II)) && LI.loaded() && (LI.unloadOnceIdle(), delete this.stereoSounds[II])
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);