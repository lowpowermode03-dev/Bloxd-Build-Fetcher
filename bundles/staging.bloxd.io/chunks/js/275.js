export const id = 275;
export const ids = [275];
export const modules = {
  38836: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      soundManager: () => gk,
      soundVolumes: () => Xk
    });
    var Qk = Gk(13480),
      hk = Gk(7847),
      ck = Gk(13473),
      xk = Gk(38839),
      Hk = Gk(38873),
      Jk = Gk(27),
      dk = Gk(19),
      Zk = Gk(38841),
      jk = Gk(38843),
      Mk = Gk(38849),
      nk = Gk(38858),
      ek = Gk(38871);
    const Xk = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Uk {
      constructor(kk, mk) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
          src: [...(0, Qk.q)(kk).src],
          pool: 15
        }), "sound")
      }
      play() {
        const kk = this._howl.play(ck.c);
        (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
        const mk = {
          stop: () => {
            var Gk;
            return null === (Gk = this.liveHowl()) || void 0 === Gk || Gk.stop(kk), mk
          },
          fade: (Gk, Qk, hk) => {
            var ck;
            return null === (ck = this.liveHowl()) || void 0 === ck || ck.fade(Gk, Qk, hk, kk), mk
          },
          rate: Gk => {
            var Qk;
            return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.rate(Gk, kk), mk
          },
          setRelativeVolume: Gk => {
            if (Gk > 1) throw new Error("Volume should be <= 1");
            const Qk = dk.b.get("soundOnFromAd") ? Gk : 0,
              hk = this.liveHowl();
            return hk && (0, ck.e)(hk, Math.min(1, Qk * this._volumeMultiplier.getTotalMultipliedVal()), kk), mk
          }
        };
        return mk
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, ck.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
    }
    const gk = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
          for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
        }))
      }
      play(kk, mk) {
        const Gk = this.loadSound(this.stereoSounds, kk).play();
        return Gk.setRelativeVolume(mk), Gk
      }
      preload(kk) {
        const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
        if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
      }
      preloadAtIdle(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
        const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const hk of Gk) this.idlePreloads.add(hk);
        const Qk = this.idlePreloadGeneration;
        (0, jk.d)(Gk, {
          ...mk,
          Nm: () => Qk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (mk) {
              return Promise.reject(mk)
            }
          }
        })
      }
      loadSound(kk, mk) {
        const Gk = kk[mk];
        if (Gk) return Gk;
        const hk = this.makeSound(kk, mk);
        for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
          var ck;
          kk[xk] || this.makeSound(kk, xk)
        }
        return hk
      }
      makeSound(kk, mk) {
        (0, nk.e)(mk);
        const Gk = new Uk(mk, dk.b.get("soundVolume"));
        return kk[mk] = Gk, Gk
      }
      freeSoundsAfterGame() {
        (0, ek.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [kk, mk] of Object.entries(this.stereoSounds)) !Zk.b.has((0, Qk.h)(kk)) && mk.loaded() && (mk.unloadOnceIdle(), delete this.stereoSounds[kk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);