export const id = 282;
export const ids = [282];
export const modules = {
  39513: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      soundManager: () => cK,
      soundVolumes: () => tK
    });
    var pK = iK(14391),
      aK = iK(8708),
      AK = iK(14377),
      XK = iK(39517),
      VK = iK(39542),
      rK = iK(29),
      QK = iK(26),
      WK = iK(39526),
      UK = iK(14398),
      vK = iK(14400),
      sK = iK(14385),
      jK = iK(39535);
    const tK = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class RK {
      constructor(KK, wK) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new VK.h, this._volumeMultiplier.setMultiplierType("globalVolume", wK), this._howl = (0, XK.countDecodesAs)(new aK.Howl({
          src: [...(0, pK.w)(KK).src],
          pool: 15
        }), "sound")
      }
      play() {
        const KK = this._howl.play(AK.b);
        (0, AK.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), KK);
        const wK = {
          stop: () => {
            var iK;
            return null === (iK = this.liveHowl()) || void 0 === iK || iK.stop(KK), wK
          },
          fade: (iK, pK, aK) => {
            var AK;
            return null === (AK = this.liveHowl()) || void 0 === AK || AK.fade(iK, pK, aK, KK), wK
          },
          rate: iK => {
            var pK;
            return null === (pK = this.liveHowl()) || void 0 === pK || pK.rate(iK, KK), wK
          },
          setRelativeVolume: iK => {
            if (iK > 1) throw new Error("Volume should be <= 1");
            const pK = QK.e.get("soundOnFromAd") ? iK : 0,
              aK = this.liveHowl();
            return aK && (0, AK.d)(aK, Math.min(1, pK * this._volumeMultiplier.getTotalMultipliedVal()), KK), wK
          }
        };
        return wK
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, AK.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(KK) {
        this._volumeMultiplier.setMultiplierType("globalVolume", KK), this._howl.volume(KK)
      }
    }
    const cK = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, rK.m.subscribe("appManagerUpdated|soundVolume", (KK => {
          for (const wK of Object.values(this.stereoSounds)) wK.setGlobalVolume(KK)
        }))
      }
      play(KK, wK) {
        const iK = this.loadSound(this.stereoSounds, KK).play();
        return iK.setRelativeVolume(wK), iK
      }
      preload(KK) {
        const wK = (0, pK.o)(KK) ? [KK] : (0, pK.z)(KK);
        if (0 === wK.length) throw new Error(`Invalid sound name ${KK} (no sound has it or starts with it)`);
        for (const iK of wK) this.loadSound(this.stereoSounds, iK)
      }
      preloadAtIdle(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vK.g;
        const iK = KK.filter((KK => !this.idlePreloads.has(KK)));
        for (const aK of iK) this.idlePreloads.add(aK);
        const pK = this.idlePreloadGeneration;
        (0, UK.c)(iK, {
          ...wK,
          VK: () => pK !== this.idlePreloadGeneration,
          fetchFile: KK => {
            this.idlePreloads.delete(KK);
            try {
              return this.preload(KK), Promise.resolve()
            } catch (wK) {
              return Promise.reject(wK)
            }
          }
        })
      }
      loadSound(KK, wK) {
        const iK = KK[wK];
        if (iK) return iK;
        const aK = this.makeSound(KK, wK);
        for (const XK of null !== (AK = (0, pK.s)(wK)) && void 0 !== AK ? AK : []) {
          var AK;
          KK[XK] || this.makeSound(KK, XK)
        }
        return aK
      }
      makeSound(KK, wK) {
        (0, sK.f)(wK);
        const iK = new RK(wK, QK.e.get("soundVolume"));
        return KK[wK] = iK, iK
      }
      freeSoundsAfterGame() {
        (0, jK.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [KK, wK] of Object.entries(this.stereoSounds)) !WK.d.has((0, pK.j)(KK)) && wK.loaded() && (wK.unloadOnceIdle(), delete this.stereoSounds[KK])
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);