export const id = 282;
export const ids = [282];
export const modules = {
  39608: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      soundManager: () => Mw,
      soundVolumes: () => Yw
    });
    var sw = xw(14125),
      Kw = xw(8592),
      ow = xw(14115),
      vw = xw(39610),
      Ow = xw(39625),
      Ww = xw(17),
      Sw = xw(14),
      Cw = xw(39612),
      Hw = xw(14128),
      bw = xw(14136),
      mw = xw(14120),
      Dw = xw(39620);
    const Yw = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class tw {
      constructor(ww, dw) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Ow.f, this._volumeMultiplier.setMultiplierType("globalVolume", dw), this._howl = (0, vw.countDecodesAs)(new Kw.Howl({
          src: [...(0, sw.q)(ww).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ww = this._howl.play(ow.c);
        (0, ow.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ww);
        const dw = {
          stop: () => {
            var xw;
            return null === (xw = this.liveHowl()) || void 0 === xw || xw.stop(ww), dw
          },
          fade: (xw, sw, Kw) => {
            var ow;
            return null === (ow = this.liveHowl()) || void 0 === ow || ow.fade(xw, sw, Kw, ww), dw
          },
          rate: xw => {
            var sw;
            return null === (sw = this.liveHowl()) || void 0 === sw || sw.rate(xw, ww), dw
          },
          setRelativeVolume: xw => {
            if (xw > 1) throw new Error("Volume should be <= 1");
            const sw = Sw.c.get("soundOnFromAd") ? xw : 0,
              Kw = this.liveHowl();
            return Kw && (0, ow.d)(Kw, Math.min(1, sw * this._volumeMultiplier.getTotalMultipliedVal()), ww), dw
          }
        };
        return dw
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, ow.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ww) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ww), this._howl.volume(ww)
      }
    }
    const Mw = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ww.m.subscribe("appManagerUpdated|soundVolume", (ww => {
          for (const dw of Object.values(this.stereoSounds)) dw.setGlobalVolume(ww)
        }))
      }
      play(ww, dw) {
        const xw = this.loadSound(this.stereoSounds, ww).play();
        return xw.setRelativeVolume(dw), xw
      }
      preload(ww) {
        const dw = (0, sw.n)(ww) ? [ww] : (0, sw.r)(ww);
        if (0 === dw.length) throw new Error(`Invalid sound name ${ww} (no sound has it or starts with it)`);
        for (const xw of dw) this.loadSound(this.stereoSounds, xw)
      }
      preloadAtIdle(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bw.f;
        const xw = ww.filter((ww => !this.idlePreloads.has(ww)));
        for (const Kw of xw) this.idlePreloads.add(Kw);
        const sw = this.idlePreloadGeneration;
        (0, Hw.d)(xw, {
          ...dw,
          Sw: () => sw !== this.idlePreloadGeneration,
          fetchFile: ww => {
            this.idlePreloads.delete(ww);
            try {
              return this.preload(ww), Promise.resolve()
            } catch (dw) {
              return Promise.reject(dw)
            }
          }
        })
      }
      loadSound(ww, dw) {
        const xw = ww[dw];
        if (xw) return xw;
        const Kw = this.makeSound(ww, dw);
        for (const vw of null !== (ow = (0, sw.o)(dw)) && void 0 !== ow ? ow : []) {
          var ow;
          ww[vw] || this.makeSound(ww, vw)
        }
        return Kw
      }
      makeSound(ww, dw) {
        (0, mw.g)(dw);
        const xw = new tw(dw, Sw.c.get("soundVolume"));
        return ww[dw] = xw, xw
      }
      freeSoundsAfterGame() {
        (0, Dw.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ww, dw] of Object.entries(this.stereoSounds)) !Cw.e.has((0, sw.k)(ww)) && dw.loaded() && (dw.unloadOnceIdle(), delete this.stereoSounds[ww])
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);