export const id = 282;
export const ids = [282];
export const modules = {
  39489: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      soundManager: () => Xh,
      soundVolumes: () => th
    });
    var xh = Bh(14148),
      Vh = Bh(8465),
      kh = Bh(14134),
      Oh = Bh(39497),
      vh = Bh(39514),
      Zh = Bh(23),
      Rh = Bh(19),
      nh = Bh(39501),
      oh = Bh(14156),
      Wh = Bh(14162),
      Th = Bh(14142),
      Hh = Bh(39509);
    const th = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class fh {
      constructor(hh, bh) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new vh.i, this._volumeMultiplier.setMultiplierType("globalVolume", bh), this._howl = (0, Oh.countDecodesAs)(new Vh.Howl({
          src: [...(0, xh.r)(hh).src],
          pool: 15
        }), "sound")
      }
      play() {
        const hh = this._howl.play(kh.c);
        (0, kh.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), hh);
        const bh = {
          stop: () => {
            var Bh;
            return null === (Bh = this.liveHowl()) || void 0 === Bh || Bh.stop(hh), bh
          },
          fade: (Bh, xh, Vh) => {
            var kh;
            return null === (kh = this.liveHowl()) || void 0 === kh || kh.fade(Bh, xh, Vh, hh), bh
          },
          rate: Bh => {
            var xh;
            return null === (xh = this.liveHowl()) || void 0 === xh || xh.rate(Bh, hh), bh
          },
          setRelativeVolume: Bh => {
            if (Bh > 1) throw new Error("Volume should be <= 1");
            const xh = Rh.d.get("soundOnFromAd") ? Bh : 0,
              Vh = this.liveHowl();
            return Vh && (0, kh.f)(Vh, Math.min(1, xh * this._volumeMultiplier.getTotalMultipliedVal()), hh), bh
          }
        };
        return bh
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, kh.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(hh) {
        this._volumeMultiplier.setMultiplierType("globalVolume", hh), this._howl.volume(hh)
      }
    }
    const Xh = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
          for (const bh of Object.values(this.stereoSounds)) bh.setGlobalVolume(hh)
        }))
      }
      play(hh, bh) {
        const Bh = this.loadSound(this.stereoSounds, hh).play();
        return Bh.setRelativeVolume(bh), Bh
      }
      preload(hh) {
        const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
        if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
        for (const Bh of bh) this.loadSound(this.stereoSounds, Bh)
      }
      preloadAtIdle(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
        const Bh = hh.filter((hh => !this.idlePreloads.has(hh)));
        for (const Vh of Bh) this.idlePreloads.add(Vh);
        const xh = this.idlePreloadGeneration;
        (0, oh.e)(Bh, {
          ...bh,
          Zh: () => xh !== this.idlePreloadGeneration,
          fetchFile: hh => {
            this.idlePreloads.delete(hh);
            try {
              return this.preload(hh), Promise.resolve()
            } catch (bh) {
              return Promise.reject(bh)
            }
          }
        })
      }
      loadSound(hh, bh) {
        const Bh = hh[bh];
        if (Bh) return Bh;
        const Vh = this.makeSound(hh, bh);
        for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
          var kh;
          hh[Oh] || this.makeSound(hh, Oh)
        }
        return Vh
      }
      makeSound(hh, bh) {
        (0, Th.e)(bh);
        const Bh = new fh(bh, Rh.d.get("soundVolume"));
        return hh[bh] = Bh, Bh
      }
      freeSoundsAfterGame() {
        (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);