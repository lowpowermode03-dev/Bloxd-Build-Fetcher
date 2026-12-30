export const id = 282;
export const ids = [282];
export const modules = {
  39760: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      soundManager: () => Im,
      soundVolumes: () => Rm
    });
    var dm = Um(14223),
      xm = Um(8652),
      Am = Um(14212),
      Dm = Um(39766),
      Bm = Um(39786),
      Pm = Um(17),
      Lm = Um(14),
      Fm = Um(39775),
      hm = Um(14225),
      bm = Um(14233),
      am = Um(14215),
      km = Um(39778);
    const Rm = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class lm {
      constructor(mm, Hm) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Bm.h, this._volumeMultiplier.setMultiplierType("globalVolume", Hm), this._howl = (0, Dm.countDecodesAs)(new xm.Howl({
          src: [...(0, dm.u)(mm).src],
          pool: 15
        }), "sound")
      }
      play() {
        const mm = this._howl.play(Am.e);
        (0, Am.i)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mm);
        const Hm = {
          stop: () => {
            var Um;
            return null === (Um = this.liveHowl()) || void 0 === Um || Um.stop(mm), Hm
          },
          fade: (Um, dm, xm) => {
            var Am;
            return null === (Am = this.liveHowl()) || void 0 === Am || Am.fade(Um, dm, xm, mm), Hm
          },
          rate: Um => {
            var dm;
            return null === (dm = this.liveHowl()) || void 0 === dm || dm.rate(Um, mm), Hm
          },
          setRelativeVolume: Um => {
            if (Um > 1) throw new Error("Volume should be <= 1");
            const dm = Lm.d.get("soundOnFromAd") ? Um : 0,
              xm = this.liveHowl();
            return xm && (0, Am.i)(xm, Math.min(1, dm * this._volumeMultiplier.getTotalMultipliedVal()), mm), Hm
          }
        };
        return Hm
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Am.k)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(mm) {
        this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
      }
    }
    const Im = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Pm.l.subscribe("appManagerUpdated|soundVolume", (mm => {
          for (const Hm of Object.values(this.stereoSounds)) Hm.setGlobalVolume(mm)
        }))
      }
      play(mm, Hm) {
        const Um = this.loadSound(this.stereoSounds, mm).play();
        return Um.setRelativeVolume(Hm), Um
      }
      preload(mm) {
        const Hm = (0, dm.m)(mm) ? [mm] : (0, dm.y)(mm);
        if (0 === Hm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
        for (const Um of Hm) this.loadSound(this.stereoSounds, Um)
      }
      preloadAtIdle(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bm.g;
        const Um = mm.filter((mm => !this.idlePreloads.has(mm)));
        for (const xm of Um) this.idlePreloads.add(xm);
        const dm = this.idlePreloadGeneration;
        (0, hm.e)(Um, {
          ...Hm,
          Pm: () => dm !== this.idlePreloadGeneration,
          fetchFile: mm => {
            this.idlePreloads.delete(mm);
            try {
              return this.preload(mm), Promise.resolve()
            } catch (Hm) {
              return Promise.reject(Hm)
            }
          }
        })
      }
      loadSound(mm, Hm) {
        const Um = mm[Hm];
        if (Um) return Um;
        const xm = this.makeSound(mm, Hm);
        for (const Dm of null !== (Am = (0, dm.q)(Hm)) && void 0 !== Am ? Am : []) {
          var Am;
          mm[Dm] || this.makeSound(mm, Dm)
        }
        return xm
      }
      makeSound(mm, Hm) {
        (0, am.i)(Hm);
        const Um = new lm(Hm, Lm.d.get("soundVolume"));
        return mm[Hm] = Um, Um
      }
      freeSoundsAfterGame() {
        (0, km.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [mm, Hm] of Object.entries(this.stereoSounds)) !Fm.c.has((0, dm.i)(mm)) && Hm.loaded() && (Hm.unloadOnceIdle(), delete this.stereoSounds[mm])
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);