export const id = 132;
export const ids = [129, 131, 132];
export const modules = {
  38968: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      countDecodesAs: () => XV,
      decodedAudio: () => MV
    });
    var kV = FV(5994),
      iV = FV(7941);
    const lV = iV.Howler,
      fV = new Map;
    let KV = 0;
    const yV = {
        song: 0,
        sound: 0
      },
      IV = new WeakMap,
      dV = new WeakSet;

    function XV(VV, GV) {
      return IV.set(VV, GV), VV
    }

    function MV() {
      return {
        bytes: KV,
        songsDecoded: yV.song,
        soundsDecoded: yV.sound
      }
    }

    function LV(VV) {
      if (dV.has(VV)) return;
      dV.add(VV);
      const GV = 1 === VV.decodeAudioData.length,
        FV = VV.decodeAudioData.bind(VV);
      VV.decodeAudioData = (VV, kV, iV) => {
        const dV = VV => {
          const GV = lV._howls.filter((VV => "loaded" !== VV._state));
          try {
            null === kV || void 0 === kV || kV(VV)
          } finally {
            const FV = GV.find((VV => "loaded" === VV._state));
            void 0 !== FV && "string" === typeof FV._src && function(VV, GV, FV) {
              var kV;
              KV += FV - (null !== (kV = fV.get(GV)) && void 0 !== kV ? kV : 0), fV.set(GV, FV);
              const iV = IV.get(VV);
              void 0 !== iV && yV[iV]++
            }(FV, FV._src, VV.length * VV.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return VV
        };
        if (!GV) return FV(VV, dV, iV);
        const XV = FV(VV).then(dV);
        return XV.catch((VV => {
          null === iV || void 0 === iV || iV(VV)
        })), XV
      }
    }(0, kV.f)(MV);
    const jV = iV.Howl.prototype,
      RV = jV.init;
    jV.init = function(VV) {
      return iV.Howler.volume(), lV.ctx && LV(lV.ctx), RV.call(this, VV)
    };
    const eV = jV.unload;
    jV.unload = function() {
      const VV = this._src,
        GV = eV.call(this);
      if ("string" !== typeof VV) return GV;
      const FV = fV.get(VV);
      return void 0 !== FV && function(VV) {
        return !lV._howls.some((GV => GV._src === VV || "string" === typeof GV._src && VV.indexOf(GV._src) >= 0))
      }(VV) && (fV.delete(VV), KV -= FV), GV
    }
  },
  38994: (VV, GV, FV) => {
    async function kV(VV) {
      const GV = await fetch(VV, {
        priority: "low"
      });
      if (!GV.ok) throw new Error(`Fetching ${VV} failed: HTTP ${GV.status}`);
      const FV = GV.body.getReader();
      for (; !(await FV.read()).done;);
    }
    FV.d(GV, {
      c: () => kV
    })
  },
  7941: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      Howl: () => iV.Howl,
      Howler: () => iV.Howler,
      howlerOutput: () => yV,
      howlerResumed: () => qV,
      musicOutput: () => oV,
      readyAudioContext: () => TV,
      resumeHowler: () => tV,
      whenAudioOutput: () => eV
    });
    var kV, iV = FV(7950),
      lV = FV(1194),
      fV = FV(7243);
    const KV = iV.Howler,
      yV = KV;

    function IV() {
      var VV, GV;
      if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
      const FV = navigator.audioSession;
      let kV;
      "auto" === (null === FV || void 0 === FV ? void 0 : FV.type) && (FV.type = "ambient");
      try {
        kV = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const iV = kV.createGain();
      iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
    }
    KV._mobileUnloaded = !0;
    const dV = KV.volume.bind(iV.Howler);
    KV.volume = function() {
      return IV(), dV(...arguments)
    };
    const XV = KV.mute.bind(iV.Howler);
    KV.mute = VV => (IV(), XV(VV));
    const MV = iV.Howl.prototype,
      LV = MV.init;
    MV.init = function(VV) {
      return IV(), LV.call(this, VV)
    };
    let jV = [];
    const RV = KV._setup;

    function eV(VV) {
      KV.ctx && KV.masterGain ? VV() : jV.push(VV)
    }

    function gV() {
      for (; KV._html5AudioPool.length < KV.html5PoolSize;) {
        const VV = new Audio;
        VV._unlocked = !0, KV._releaseHtml5Audio(VV)
      }
      for (const GV of KV._howls)
        if (!GV._webAudio)
          for (const FV of GV._getSoundIds()) {
            var VV;
            const kV = null === (VV = GV._soundById(FV)) || void 0 === VV ? void 0 : VV._node;
            kV && !kV._unlocked && (kV._unlocked = !0, kV.load())
          }
    }
    KV._setup = function() {
      if (null === RV || void 0 === RV || RV.call(this), KV.ctx && KV.masterGain && jV.length > 0) {
        const GV = jV;
        jV = [];
        for (const FV of GV) try {
          FV()
        } catch (VV) {
          console.error("Audio output waiter failed", VV)
        }
      }
    }, (0, fV.l)() && (KV._unlockAudio = () => {
      const VV = KV.ctx;
      if (KV._audioUnlocked || !VV) return;
      KV.autoUnlock = !1;
      const GV = VV.createBuffer(1, 1, 22050);
      KV._scratchBuffer = GV;
      const FV = new AbortController;
      let kV = "afterPaint";
      const iV = () => {
          var kV;
          if (KV._audioUnlocked) return;
          null === (kV = KV._autoResume) || void 0 === kV || kV.call(KV);
          const iV = VV.createBufferSource();
          iV.buffer = GV, iV.connect(VV.destination), iV.start(0), VV.resume().catch((() => {})), iV.onended = () => {
            iV.disconnect(0), KV._audioUnlocked = !0, FV.abort();
            for (const VV of KV._howls) VV._emit("unlock")
          }
        },
        yV = () => {
          gV(), iV()
        },
        IV = GV => {
          if (gV(), "inTap" === kV) {
            if ("running" === VV.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), iV()
          } else "afterPaint" === kV && (kV = "queued", (0, lV.e)(GV.timeStamp, (() => {
            kV = "inTap", iV()
          })))
        };
      for (const lV of ["touchstart", "touchend"]) document.addEventListener(lV, yV, {
        capture: !0,
        signal: FV.signal
      });
      for (const lV of fV.e) document.addEventListener(lV, IV, {
        capture: !0,
        signal: FV.signal
      })
    });
    let YV = 0;
    const wV = null === (kV = KV._autoSuspend) || void 0 === kV ? void 0 : kV.bind(iV.Howler);

    function oV() {
      TV();
      const {
        ctx: VV,
        masterGain: GV
      } = KV;
      return VV && GV ? {
        ctx: VV,
        destination: GV,
        holdAwake: VV => {
          var GV, FV;
          (YV += VV ? 1 : -1, VV) ? null === (GV = KV._autoResume) || void 0 === GV || GV.call(KV): null === (FV = KV._autoSuspend) || void 0 === FV || FV.call(KV)
        },
        sleep: () => {
          var GV;
          if (YV > 0 || "suspending" === KV.state || "running" !== VV.state) return;
          OV(), null === (GV = KV._autoSuspend) || void 0 === GV || GV.call(KV);
          const FV = KV._suspendTimer;
          if (null === FV || void 0 === FV) return;
          clearTimeout(FV), KV._suspendTimer = null, KV.state = "suspending";
          const kV = () => {
            var VV, GV;
            (KV.state = "suspended", KV._resumeAfterSuspend) && (delete KV._resumeAfterSuspend, null === (VV = KV._autoResume) || void 0 === VV || VV.call(KV), null === (GV = KV._autoSuspend) || void 0 === GV || GV.call(KV))
          };
          VV.suspend().then(kV, kV)
        },
        wake: tV
      } : null
    }

    function OV() {
      KV._suspendTimer && (clearTimeout(KV._suspendTimer), KV._suspendTimer = null)
    }

    function tV() {
      const VV = KV.ctx;
      if (VV && "running" !== VV.state) {
        if ("suspending" === KV.state) return KV._resumeAfterSuspend = !0, void VV.resume().catch((() => {}));
        OV(), VV.resume().then(AV, (() => {}))
      }
    }

    function qV() {
      "suspending" !== KV.state ? AV() : KV._resumeAfterSuspend = !0
    }

    function AV() {
      var VV;
      KV.state = "running";
      for (const GV of KV._howls) GV._emit("resume");
      null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
    }

    function TV() {
      var VV;
      (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
    }
    wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
      console.error("Button click sound failed to load", VV)
    }))
  },
  38976: (VV, GV, FV) => {
    function kV(VV, GV) {
      let {
        afterJoin: FV,
        joining: kV,
        idle: iV,
        fetchFile: lV,
        uG: fV = () => !1
      } = GV;
      const KV = GV => {
        GV >= VV.length || fV() || FV((() => {
          iV((() => {
            fV() || (kV() ? KV(GV) : lV(VV[GV]).catch((() => {})).finally((() => {
              KV(GV + 1)
            })))
          }))
        }))
      };
      KV(0)
    }
    FV.d(GV, {
      b: () => kV
    })
  },
  38981: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      d: () => fV,
      h: () => lV,
      l: () => iV
    });
    class kV {
      constructor(VV) {
        this.maxMs = VV, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
      }
      get settled() {
        return "settled" === this.phase
      }
      entered() {
        "out" === this.phase && this.start()
      }
      chunkArrived() {
        "settling" === this.phase && (this.lastChunkAt = performance.now())
      }
      worldReset() {
        "out" !== this.phase && this.start()
      }
      left() {
        return this.phase = "out", clearTimeout(this.timer), this.timer = void 0, this.waiters.splice(0)
      }
      whenSettled(VV) {
        this.entered(), "settled" === this.phase ? VV() : this.waiters.push(VV)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const VV = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (VV > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), VV);
        else {
          this.phase = "settled";
          for (const VV of this.waiters.splice(0)) try {
            VV()
          } catch (GV) {
            console.error("A wait for the join's chunks failed", GV)
          }
        }
      }
    }
    const iV = new kV(8e3),
      lV = new kV(6e4);

    function fV() {
      iV.chunkArrived(), lV.chunkArrived()
    }

    function KV() {
      iV.worldReset(), lV.worldReset()
    }
  },
  38974: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    const kV = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38978: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => MV,
      c: () => LV,
      f: () => jV
    });
    var kV = FV(21),
      iV = FV(1305),
      lV = FV(38981),
      fV = FV(27),
      KV = FV(971);

    function yV(VV, GV, FV) {
      const kV = FV => {
          (0, iV.e)(GV(), (() => {
            "inGame" === GV() ? VV.whenSettled(FV) : FV()
          }))
        },
        lV = fV.i.subscribe("appManagerUpdated|gameState", (GV => {
          if ("inGame" !== GV)
            for (const FV of VV.left()) kV(FV);
          else VV.entered()
        }));
      return {
        wait: {
          afterJoin: kV,
          joining: () => {
            const FV = GV();
            return (0, iV.f)(FV) || "inGame" === FV && !VV.settled
          },
          idle: FV
        },
        settledIdle: (VV, GV) => {
          let iV = null,
            lV = !1;
          return kV((() => {
            lV || (iV = FV(VV, GV))
          })), () => {
            var VV;
            lV = !0, null === (VV = iV) || void 0 === VV || VV()
          }
        },
        stop: () => {
          fV.i.unsubscribe(lV)
        }
      }
    }
    const IV = () => kV.e.get("gameState"),
      dV = yV(lV.h, IV, KV.d),
      XV = yV(lV.l, IV, KV.d),
      MV = dV.wait,
      LV = XV.wait,
      jV = XV.settledIdle
  },
  38986: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV
    });
    var kV = FV(13507),
      iV = FV(38994),
      lV = FV(7941),
      fV = FV(38976);
    const KV = function(VV) {
      const GV = new Set,
        FV = new Set,
        iV = GV => GV.flatMap((GV => {
          const FV = (iV = (0, kV.v)(GV).src, lV = VV.canPlay, iV.find((VV => {
            var GV;
            const FV = null === (GV = /\.([^.]+)$/.exec(VV.split("?", 1)[0])) || void 0 === GV ? void 0 : GV[1];
            return void 0 !== FV && lV(FV.toLowerCase())
          })));
          var iV, lV;
          return void 0 === FV ? [] : [FV]
        }));
      return lV => {
        var KV;
        const yV = (0, kV.j)(lV),
          IV = [];
        GV.has(yV) || (GV.add(yV), IV.push(...iV((0, kV.m)(yV).filter((VV => VV !== lV)))));
        const [dV, XV] = null !== (KV = [...kV.d].find((VV => {
          let [, GV] = VV;
          return GV.includes(yV)
        }))) && void 0 !== KV ? KV : [void 0, []];
        if (void 0 !== dV && !FV.has(dV)) {
          FV.add(dV);
          for (const VV of XV) GV.has(VV) || (GV.add(VV), IV.push(...iV((0, kV.m)(VV))))
        }
        IV.length > 0 && (0, fV.b)(IV, VV)
      }
    }({
      ...FV(38978).b,
      fetchFile: iV.c,
      canPlay: VV => !!lV.Howler.codecs(VV)
    })
  },
  39001: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => wV,
      c: () => gV,
      f: () => eV
    });
    var kV = FV(1754),
      iV = FV(7941);
    const lV = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      fV = .08,
      KV = .1,
      yV = 30;
    let IV = null,
      dV = !1,
      XV = null,
      MV = null,
      LV = !1,
      jV = !1;

    function RV(VV) {
      return Math.min(2e4, VV.sampleRate / 2)
    }

    function eV(VV) {
      LV = VV, YV()
    }

    function gV(VV) {
      VV !== jV && (0, kV.o)("audio") && (0, kV.l)("audio", "lava: muffle " + (VV ? "on" : "off")), jV = VV, YV()
    }

    function YV() {
      const VV = jV ? "lava" : LV ? "water" : null;
      if (VV === XV) return;
      const {
        ctx: GV,
        masterGain: FV
      } = iV.howlerOutput;
      if (!GV || !FV) return XV = null, void((0, kV.o)("audio") && (0, kV.l)("audio", `muffle: no audio output yet, not muffled (${null!==VV&&void 0!==VV?VV:"out"})`));
      XV = VV, null !== MV && (clearTimeout(MV), MV = null), IV && IV.context === GV && dV || (IV = GV.createBiquadFilter(), IV.type = "lowpass", IV.Q.value = lV[null !== VV && void 0 !== VV ? VV : "water"].q, dV = !1);
      const {
        frequency: eV,
        Q: gV
      } = IV, YV = GV.currentTime;
      if (eV.cancelScheduledValues(YV), VV) {
        const {
          hz: iV,
          q: KV
        } = lV[VV];
        return dV ? (eV.setValueAtTime(eV.value, YV), gV.cancelScheduledValues(YV), gV.setValueAtTime(gV.value, YV), gV.linearRampToValueAtTime(KV, YV + fV)) : (eV.setValueAtTime(RV(GV), YV), gV.cancelScheduledValues(YV), gV.setValueAtTime(KV, YV), IV.connect(GV.destination), FV.connect(IV), OV(FV, GV.destination), dV = !0, (0, kV.o)("audio") && (0, kV.l)("audio", `${VV}: low-pass in the graph (context ${GV.state}, ${GV.sampleRate} Hz)`)), void eV.exponentialRampToValueAtTime(iV, YV + fV)
      }
      eV.setValueAtTime(eV.value, YV), eV.exponentialRampToValueAtTime(RV(GV), YV + KV), MV = setTimeout(oV, 1e3 * KV + yV)
    }

    function wV() {
      LV = !1, jV = !1, XV = null, null !== MV && (clearTimeout(MV), MV = null), oV()
    }

    function oV() {
      if (MV = null, !dV || !IV) return;
      dV = !1;
      const {
        masterGain: VV
      } = iV.howlerOutput, GV = IV.context;
      VV && VV.context === GV && (VV.connect(GV.destination), OV(VV, IV)), IV.disconnect(), (0, kV.o)("audio") && (0, kV.l)("audio", "muffle: low-pass out of the graph")
    }

    function OV(VV, GV) {
      try {
        VV.disconnect(GV)
      } catch {}
    }(0, iV.whenAudioOutput)((function() {
      (LV || jV) && YV()
    }))
  },
  39006: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      e: () => kV
    });
    class kV {
      constructor(VV) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = VV
      }
      setMultiplierType(VV, GV) {
        var FV;
        this.multipliers[VV] = GV, null === (FV = this._onUpdate) || void 0 === FV || FV.call(this)
      }
      removeMultiplier(VV) {
        var GV;
        delete this.multipliers[VV], null === (GV = this._onUpdate) || void 0 === GV || GV.call(this)
      }
      getMultiplierType(VV) {
        return this.multipliers[VV]
      }
      getTotalMultipliedVal() {
        let VV = 1;
        for (const GV in this.multipliers) VV *= this.multipliers[GV];
        return VV
      }
    }
    class iV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = VV
      }
      setBooleanType(VV, GV) {
        const FV = this._getTotalBooleanVal();
        this.booleans[VV] = !!GV;
        const kV = this.getTotalBooleanVal();
        var iV;
        kV !== FV && (null === (iV = this._onUpdate) || void 0 === iV || iV.call(this, kV, this.booleans));
        return kV
      }
      removeBoolean(VV) {
        const GV = this._getTotalBooleanVal();
        delete this.booleans[VV];
        const FV = this._getTotalBooleanVal();
        var kV;
        null !== FV && FV !== GV && (null === (kV = this._onUpdate) || void 0 === kV || kV.call(this, FV, this.booleans));
        return null !== FV && void 0 !== FV && FV
      }
      getBooleanType(VV) {
        return this.booleans[VV]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var VV;
        null === (VV = this._onUpdate) || void 0 === VV || VV.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class lV extends iV {
      getTotalBooleanVal() {
        const VV = this._getTotalBooleanVal();
        if (null === VV) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return VV
      }
      _getTotalBooleanVal() {
        let VV = !1,
          GV = !1;
        for (const FV in this.booleans) VV = !0, GV ||= this.booleans[FV];
        return VV ? GV : null
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);