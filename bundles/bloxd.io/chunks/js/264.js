export const id = 264;
export const ids = [264];
export const modules = {
  38393: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      soundManager: () => SE,
      soundVolumes: () => jE
    });
    var uE = XE(13259),
      OE = XE(939),
      pE = XE(7917),
      lE = XE(13256),
      UE = XE(38398),
      DE = XE(38456),
      qE = XE(3359);

    function CE(EE) {
      return EE === (0, qE.h)().iG ? (0, qE.h)().sG : EE
    }
    var IE = XE(475),
      cE = XE.n(IE),
      LE = XE(38453),
      ME = XE(33),
      eE = XE(25),
      AE = XE(38407),
      PE = XE(38410),
      oE = XE(38414),
      JE = XE(38422),
      TE = XE(38427),
      yE = XE(38439),
      bE = XE(38446),
      HE = XE(38448);
    const hE = new Set(["note"]),
      jE = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const zE = {
      stop: () => zE,
      fade: () => zE,
      rate: () => zE,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => zE,
      setPannerAttr: () => zE,
      setPosition: () => zE,
      setMuffle: () => zE
    };
    class QE {
      constructor(EE, mE) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new DE.d, this._volumeMultiplier.setMultiplierType("globalVolume", mE), this._howl = (0, UE.countDecodesAs)(new pE.Howl({
          src: [...(0, uE.k)(EE).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const mE = this._howl.play(lE.b);
        EE && this._howl.loop(!0, mE);
        let XE = 1;
        (0, lE.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), mE);
        const uE = {
          stop: () => {
            var EE;
            return null === (EE = this.liveHowl()) || void 0 === EE || EE.stop(mE), uE
          },
          fade: (EE, XE, OE) => {
            var pE;
            return null === (pE = this.liveHowl()) || void 0 === pE || pE.fade(EE, XE, OE, mE), uE
          },
          rate: EE => {
            var XE;
            return null === (XE = this.liveHowl()) || void 0 === XE || XE.rate(EE, mE), uE
          },
          stopsAtOnce: () => this._howl.playing(mE) && !this._howl._playLock,
          isAlive: () => {
            const EE = this._howl._soundById(mE);
            return !this._loadFailed && !!EE && !EE._ended
          },
          getDurationMs: () => this._howl._soundById(mE) ? 1e3 * this._howl.duration(mE) / this._howl.rate(mE) : 0,
          getVolume: () => XE * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => XE,
          setRelativeVolume: EE => {
            if (EE > 1) throw new Error("Volume should be <= 1");
            XE = eE.e.get("soundOnFromAd") ? EE : 0;
            const OE = this.liveHowl();
            return OE && (0, lE.f)(OE, Math.min(1, XE * this._volumeMultiplier.getTotalMultipliedVal()), mE), uE
          },
          setPannerAttr: EE => {
            let {
              coneInnerAngle: XE,
              coneOuterAngle: OE = 360,
              coneOuterGain: pE,
              distanceModel: lE,
              maxDistance: UE,
              panningModel: DE,
              refDistance: qE,
              rolloffFactor: CE
            } = EE;
            return this._setPannerAttr({
              id: mE,
              coneInnerAngle: XE,
              coneOuterAngle: OE,
              coneOuterGain: pE,
              distanceModel: lE,
              maxDistance: UE,
              panningModel: DE,
              refDistance: qE,
              rolloffFactor: CE
            }), uE
          },
          setPosition: EE => {
            var XE;
            return null === (XE = this.liveHowl()) || void 0 === XE || XE.pos(EE[2], EE[1], EE[0], mE), uE
          },
          setMuffle: EE => {
            const XE = this.liveHowl();
            return XE && (0, HE.c)(XE, mE, EE), uE
          }
        };
        return uE
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, lE.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(EE) {
        this._volumeMultiplier.setMultiplierType("globalVolume", EE), this._howl.volume(EE)
      }
      _setPannerAttr(EE) {
        let {
          id: mE,
          coneInnerAngle: XE = 360,
          coneOuterAngle: uE = 360,
          coneOuterGain: OE = 0,
          distanceModel: pE = "inverse",
          maxDistance: lE = 1e3,
          panningModel: UE = "HRTF",
          refDistance: DE = LE.f,
          rolloffFactor: qE = 1
        } = EE;
        const CE = this.liveHowl();
        if (null === CE) return;
        CE.pannerAttr({
          coneOuterAngle: uE
        }, mE);
        const IE = {
          coneInnerAngle: XE,
          coneOuterAngle: uE,
          coneOuterGain: OE,
          distanceModel: pE,
          maxDistance: lE,
          panningModel: UE,
          refDistance: DE,
          rolloffFactor: qE
        };
        CE.pannerAttr(IE, mE)
      }
    }
    const SE = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new AE.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, ME.n.subscribe("appManagerUpdated|soundVolume", (EE => {
          const mE = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const XE of mE) XE.setGlobalVolume(EE)
        }))
      }
      play(EE, mE) {
        var XE;
        let pE, lE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (XE = (0, qE.h)()) || void 0 === XE ? void 0 : XE.sG,
          UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LE.d,
          DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : LE.f,
          IE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var ME;
        (0, qE.h)() ? pE = !!Array.isArray(lE) || CE(lE) !== (null === (ME = (0, qE.h)()) || void 0 === ME ? void 0 : ME.sG): pE = !1;
        const eE = (0, uE.d)(EE),
          PE = this.loadSound(pE ? this.spatialSounds : this.stereoSounds, EE);
        if (!pE) {
          const EE = PE.play(IE);
          return EE.setRelativeVolume(mE), EE
        }
        const oE = (0, qE.h)(),
          JE = Array.isArray(lE) ? lE : oE.iW.Fy(lE),
          TE = oE.iW.Fy(oE.sG);
        if (!JE || cE().sqrDist(JE, TE) > UE * UE) return zE;
        let yE;
        if (!IE) {
          if (!this.spatialVoices.admit({
              group: hE.has(eE) ? null : (0, AE.j)(EE),
              loudness: (0, AE.f)(mE, cE().YD(JE, TE), DE),
              startMs: performance.now(),
              getDurationMs: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.getDurationMs()) && void 0 !== EE ? EE : 0
              },
              isAlive: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.isAlive()) && void 0 !== EE && EE
              },
              canStop: () => {
                var EE, mE;
                return null !== (EE = null === (mE = yE) || void 0 === mE ? void 0 : mE.stopsAtOnce()) && void 0 !== EE && EE
              },
              stop: () => {
                var EE;
                null === (EE = yE) || void 0 === EE || EE.stop()
              }
            })) return zE
        }
        return yE = PE.play(IE), yE.setRelativeVolume(mE), yE.setPannerAttr({
          refDistance: DE
        }), yE.setPosition([JE[0], JE[1] + OE.f.QL * OE.f.playerEyeToHeightRatio, JE[2]]), !IE && (0, bE.i)() && (0, bE.h)(eE, EE, JE[0] - TE[0], JE[2] - TE[2]), yE
      }
      preload(EE) {
        const mE = (0, uE.g)(EE) ? [EE] : (0, uE.n)(EE);
        if (0 === mE.length) throw new Error(`Invalid sound name ${EE} (no sound has it or starts with it)`);
        for (const XE of mE) this.loadSound(this.stereoSounds, XE)
      }
      preloadAtIdle(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JE.e;
        const XE = EE.filter((EE => !this.idlePreloads.has(EE)));
        for (const OE of XE) this.idlePreloads.add(OE);
        const uE = this.idlePreloadGeneration;
        (0, oE.e)(XE, {
          ...mE,
          zu: () => uE !== this.idlePreloadGeneration,
          fetchFile: EE => {
            this.idlePreloads.delete(EE);
            try {
              return this.preload(EE), Promise.resolve()
            } catch (mE) {
              return Promise.reject(mE)
            }
          }
        })
      }
      loadSound(EE, mE) {
        const XE = EE[mE];
        if (XE) return XE;
        const OE = this.makeSound(EE, mE);
        for (const lE of null !== (pE = (0, uE.i)(mE)) && void 0 !== pE ? pE : []) {
          var pE;
          EE[lE] || this.makeSound(EE, lE)
        }
        return OE
      }
      makeSound(EE, mE) {
        (0, TE.d)(mE);
        const XE = new QE(mE, eE.e.get("soundVolume"));
        return EE[mE] = XE, XE
      }
      freeSoundsAfterGame() {
        (0, yE.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const EE of [this.stereoSounds, this.spatialSounds])
          for (const [mE, XE] of Object.entries(EE)) !PE.c.has((0, uE.d)(mE)) && XE.loaded() && (XE.unloadOnceIdle(), delete EE[mE])
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);