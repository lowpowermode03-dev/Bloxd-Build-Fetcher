export const id = 279;
export const ids = [279];
export const modules = {
  39058: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      soundManager: () => ft,
      soundVolumes: () => it
    });
    var kt = Bt(13672),
      St = Bt(8159),
      Nt = Bt(13665),
      gt = Bt(39064),
      Lt = Bt(39109),
      Yt = Bt(19),
      Dt = Bt(13),
      dt = Bt(39069),
      xt = Bt(39073),
      nt = Bt(39075),
      Ut = Bt(39091),
      Mt = Bt(39103);
    const it = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Wt {
      constructor(tt, rt) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Lt.e, this._volumeMultiplier.setMultiplierType("globalVolume", rt), this._howl = (0, gt.countDecodesAs)(new St.Howl({
          src: [...(0, kt.v)(tt).src],
          pool: 15
        }), "sound")
      }
      play() {
        const tt = this._howl.play(Nt.e);
        (0, Nt.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), tt);
        const rt = {
          stop: () => {
            var Bt;
            return null === (Bt = this.liveHowl()) || void 0 === Bt || Bt.stop(tt), rt
          },
          fade: (Bt, kt, St) => {
            var Nt;
            return null === (Nt = this.liveHowl()) || void 0 === Nt || Nt.fade(Bt, kt, St, tt), rt
          },
          rate: Bt => {
            var kt;
            return null === (kt = this.liveHowl()) || void 0 === kt || kt.rate(Bt, tt), rt
          },
          setRelativeVolume: Bt => {
            if (Bt > 1) throw new Error("Volume should be <= 1");
            const kt = Dt.e.get("soundOnFromAd") ? Bt : 0,
              St = this.liveHowl();
            return St && (0, Nt.f)(St, Math.min(1, kt * this._volumeMultiplier.getTotalMultipliedVal()), tt), rt
          }
        };
        return rt
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Nt.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(tt) {
        this._volumeMultiplier.setMultiplierType("globalVolume", tt), this._howl.volume(tt)
      }
    }
    const ft = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Yt.g.subscribe("appManagerUpdated|soundVolume", (tt => {
          for (const rt of Object.values(this.stereoSounds)) rt.setGlobalVolume(tt)
        }))
      }
      play(tt, rt) {
        const Bt = this.loadSound(this.stereoSounds, tt).play();
        return Bt.setRelativeVolume(rt), Bt
      }
      preload(tt) {
        const rt = (0, kt.q)(tt) ? [tt] : (0, kt.y)(tt);
        if (0 === rt.length) throw new Error(`Invalid sound name ${tt} (no sound has it or starts with it)`);
        for (const Bt of rt) this.loadSound(this.stereoSounds, Bt)
      }
      preloadAtIdle(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt.c;
        const Bt = tt.filter((tt => !this.idlePreloads.has(tt)));
        for (const St of Bt) this.idlePreloads.add(St);
        const kt = this.idlePreloadGeneration;
        (0, xt.c)(Bt, {
          ...rt,
          PB: () => kt !== this.idlePreloadGeneration,
          fetchFile: tt => {
            this.idlePreloads.delete(tt);
            try {
              return this.preload(tt), Promise.resolve()
            } catch (rt) {
              return Promise.reject(rt)
            }
          }
        })
      }
      loadSound(tt, rt) {
        const Bt = tt[rt];
        if (Bt) return Bt;
        const St = this.makeSound(tt, rt);
        for (const gt of null !== (Nt = (0, kt.t)(rt)) && void 0 !== Nt ? Nt : []) {
          var Nt;
          tt[gt] || this.makeSound(tt, gt)
        }
        return St
      }
      makeSound(tt, rt) {
        (0, Ut.c)(rt);
        const Bt = new Wt(rt, Dt.e.get("soundVolume"));
        return tt[rt] = Bt, Bt
      }
      freeSoundsAfterGame() {
        (0, Mt.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [tt, rt] of Object.entries(this.stereoSounds)) !dt.b.has((0, kt.k)(tt)) && rt.loaded() && (rt.unloadOnceIdle(), delete this.stereoSounds[tt])
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);