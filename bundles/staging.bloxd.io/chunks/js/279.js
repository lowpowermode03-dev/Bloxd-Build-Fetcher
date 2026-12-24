export const id = 279;
export const ids = [279];
export const modules = {
  39004: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      soundManager: () => zi,
      soundVolumes: () => Xi
    });
    var ei = Ui(13801),
      Ri = Ui(8195),
      Wi = Ui(13794),
      mi = Ui(39007),
      li = Ui(39046),
      Gi = Ui(31),
      Ii = Ui(22),
      vi = Ui(39015),
      Si = Ui(39018),
      Pi = Ui(39022),
      Di = Ui(39034),
      Zi = Ui(39041);
    const Xi = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Qi {
      constructor(ii, ui) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new li.d, this._volumeMultiplier.setMultiplierType("globalVolume", ui), this._howl = (0, mi.countDecodesAs)(new Ri.Howl({
          src: [...(0, ei.n)(ii).src],
          pool: 15
        }), "sound")
      }
      play() {
        const ii = this._howl.play(Wi.b);
        (0, Wi.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), ii);
        const ui = {
          stop: () => {
            var Ui;
            return null === (Ui = this.liveHowl()) || void 0 === Ui || Ui.stop(ii), ui
          },
          fade: (Ui, ei, Ri) => {
            var Wi;
            return null === (Wi = this.liveHowl()) || void 0 === Wi || Wi.fade(Ui, ei, Ri, ii), ui
          },
          rate: Ui => {
            var ei;
            return null === (ei = this.liveHowl()) || void 0 === ei || ei.rate(Ui, ii), ui
          },
          setRelativeVolume: Ui => {
            if (Ui > 1) throw new Error("Volume should be <= 1");
            const ei = Ii.c.get("soundOnFromAd") ? Ui : 0,
              Ri = this.liveHowl();
            return Ri && (0, Wi.c)(Ri, Math.min(1, ei * this._volumeMultiplier.getTotalMultipliedVal()), ii), ui
          }
        };
        return ui
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Wi.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ii) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ii), this._howl.volume(ii)
      }
    }
    const zi = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gi.h.subscribe("appManagerUpdated|soundVolume", (ii => {
          for (const ui of Object.values(this.stereoSounds)) ui.setGlobalVolume(ii)
        }))
      }
      play(ii, ui) {
        const Ui = this.loadSound(this.stereoSounds, ii).play();
        return Ui.setRelativeVolume(ui), Ui
      }
      preload(ii) {
        const ui = (0, ei.i)(ii) ? [ii] : (0, ei.r)(ii);
        if (0 === ui.length) throw new Error(`Invalid sound name ${ii} (no sound has it or starts with it)`);
        for (const Ui of ui) this.loadSound(this.stereoSounds, Ui)
      }
      preloadAtIdle(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pi.f;
        const Ui = ii.filter((ii => !this.idlePreloads.has(ii)));
        for (const Ri of Ui) this.idlePreloads.add(Ri);
        const ei = this.idlePreloadGeneration;
        (0, Si.b)(Ui, {
          ...ui,
          YU: () => ei !== this.idlePreloadGeneration,
          fetchFile: ii => {
            this.idlePreloads.delete(ii);
            try {
              return this.preload(ii), Promise.resolve()
            } catch (ui) {
              return Promise.reject(ui)
            }
          }
        })
      }
      loadSound(ii, ui) {
        const Ui = ii[ui];
        if (Ui) return Ui;
        const Ri = this.makeSound(ii, ui);
        for (const mi of null !== (Wi = (0, ei.j)(ui)) && void 0 !== Wi ? Wi : []) {
          var Wi;
          ii[mi] || this.makeSound(ii, mi)
        }
        return Ri
      }
      makeSound(ii, ui) {
        (0, Di.b)(ui);
        const Ui = new Qi(ui, Ii.c.get("soundVolume"));
        return ii[ui] = Ui, Ui
      }
      freeSoundsAfterGame() {
        (0, Zi.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [ii, ui] of Object.entries(this.stereoSounds)) !vi.d.has((0, ei.e)(ii)) && ui.loaded() && (ui.unloadOnceIdle(), delete this.stereoSounds[ii])
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);