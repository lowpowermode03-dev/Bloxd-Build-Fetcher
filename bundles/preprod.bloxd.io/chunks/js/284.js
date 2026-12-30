export const id = 284;
export const ids = [284];
export const modules = {
  39467: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      soundManager: () => um,
      soundVolumes: () => Vm
    });
    var am = Qm(14117),
      Xm = Qm(8598),
      Om = Qm(14109),
      nm = Qm(39471),
      gm = Qm(39491),
      Ym = Qm(23),
      cm = Qm(16),
      Km = Qm(39477),
      ym = Qm(14123),
      em = Qm(14127),
      Fm = Qm(14111),
      bm = Qm(39485);
    const Vm = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Dm {
      constructor(mm, xm) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
          src: [...(0, am.s)(mm).src],
          pool: 15
        }), "sound")
      }
      play(mm) {
        if (mm > 1) throw new Error("Volume should be <= 1");
        const xm = cm.e.get("soundOnFromAd") ? mm : 0,
          Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
          am = {
            stop: () => {
              var mm;
              return null === (mm = this.liveHowl()) || void 0 === mm || mm.stop(Qm), am
            },
            fade: (mm, xm, Xm) => {
              var Om;
              return null === (Om = this.liveHowl()) || void 0 === Om || Om.fade(mm, xm, Xm, Qm), am
            },
            rate: mm => {
              var xm;
              return null === (xm = this.liveHowl()) || void 0 === xm || xm.rate(mm, Qm), am
            }
          };
        return am
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Om.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(mm) {
        this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
      }
    }
    const um = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
          for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
        }))
      }
      play(mm, xm) {
        return this.loadSound(this.stereoSounds, mm).play(xm)
      }
      preload(mm) {
        const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
        if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
        for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
      }
      preloadAtIdle(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
        const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
        for (const Xm of Qm) this.idlePreloads.add(Xm);
        const am = this.idlePreloadGeneration;
        (0, ym.d)(Qm, {
          ...xm,
          bQ: () => am !== this.idlePreloadGeneration,
          fetchFile: mm => {
            this.idlePreloads.delete(mm);
            try {
              return this.preload(mm), Promise.resolve()
            } catch (xm) {
              return Promise.reject(xm)
            }
          }
        })
      }
      loadSound(mm, xm) {
        const Qm = mm[xm];
        if (Qm) return Qm;
        const Xm = this.makeSound(mm, xm);
        for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
          var Om;
          mm[nm] || this.makeSound(mm, nm)
        }
        return Xm
      }
      makeSound(mm, xm) {
        (0, Fm.e)(xm);
        const Qm = new Dm(xm, cm.e.get("soundVolume"));
        return mm[xm] = Qm, Qm
      }
      freeSoundsAfterGame() {
        (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);