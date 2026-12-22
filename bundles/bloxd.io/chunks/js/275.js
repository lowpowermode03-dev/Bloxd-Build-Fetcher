export const id = 275;
export const ids = [275];
export const modules = {
  38972: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      soundManager: () => bF,
      soundVolumes: () => GF
    });
    var EF = yF(13462),
      VF = yF(7838),
      UF = yF(13456),
      ZF = yF(38974),
      pF = yF(39019),
      uF = yF(22),
      HF = yF(15),
      NF = yF(38979),
      rF = yF(38987),
      AF = yF(38995),
      CF = yF(39002),
      JF = yF(39011);
    const GF = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class eF {
      constructor(FF, LF) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new pF.e, this._volumeMultiplier.setMultiplierType("globalVolume", LF), this._howl = (0, ZF.countDecodesAs)(new VF.Howl({
          src: [...(0, EF.q)(FF).src],
          pool: 15
        }), "sound")
      }
      play() {
        const FF = this._howl.play(UF.c);
        (0, UF.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), FF);
        const LF = {
          stop: () => {
            var yF;
            return null === (yF = this.liveHowl()) || void 0 === yF || yF.stop(FF), LF
          },
          fade: (yF, EF, VF) => {
            var UF;
            return null === (UF = this.liveHowl()) || void 0 === UF || UF.fade(yF, EF, VF, FF), LF
          },
          rate: yF => {
            var EF;
            return null === (EF = this.liveHowl()) || void 0 === EF || EF.rate(yF, FF), LF
          },
          setRelativeVolume: yF => {
            if (yF > 1) throw new Error("Volume should be <= 1");
            const EF = HF.b.get("soundOnFromAd") ? yF : 0,
              VF = this.liveHowl();
            return VF && (0, UF.d)(VF, Math.min(1, EF * this._volumeMultiplier.getTotalMultipliedVal()), FF), LF
          }
        };
        return LF
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, UF.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(FF) {
        this._volumeMultiplier.setMultiplierType("globalVolume", FF), this._howl.volume(FF)
      }
    }
    const bF = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, uF.j.subscribe("appManagerUpdated|soundVolume", (FF => {
          for (const LF of Object.values(this.stereoSounds)) LF.setGlobalVolume(FF)
        }))
      }
      play(FF, LF) {
        const yF = this.loadSound(this.stereoSounds, FF).play();
        return yF.setRelativeVolume(LF), yF
      }
      preload(FF) {
        const LF = (0, EF.j)(FF) ? [FF] : (0, EF.u)(FF);
        if (0 === LF.length) throw new Error(`Invalid sound name ${FF} (no sound has it or starts with it)`);
        for (const yF of LF) this.loadSound(this.stereoSounds, yF)
      }
      preloadAtIdle(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF.g;
        const yF = FF.filter((FF => !this.idlePreloads.has(FF)));
        for (const VF of yF) this.idlePreloads.add(VF);
        const EF = this.idlePreloadGeneration;
        (0, rF.d)(yF, {
          ...LF,
          hL: () => EF !== this.idlePreloadGeneration,
          fetchFile: FF => {
            this.idlePreloads.delete(FF);
            try {
              return this.preload(FF), Promise.resolve()
            } catch (LF) {
              return Promise.reject(LF)
            }
          }
        })
      }
      loadSound(FF, LF) {
        const yF = FF[LF];
        if (yF) return yF;
        const VF = this.makeSound(FF, LF);
        for (const ZF of null !== (UF = (0, EF.m)(LF)) && void 0 !== UF ? UF : []) {
          var UF;
          FF[ZF] || this.makeSound(FF, ZF)
        }
        return VF
      }
      makeSound(FF, LF) {
        (0, CF.e)(LF);
        const yF = new eF(LF, HF.b.get("soundVolume"));
        return FF[LF] = yF, yF
      }
      freeSoundsAfterGame() {
        (0, JF.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [FF, LF] of Object.entries(this.stereoSounds)) !NF.d.has((0, EF.g)(FF)) && LF.loaded() && (LF.unloadOnceIdle(), delete this.stereoSounds[FF])
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);