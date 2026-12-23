export const id = 133;
export const ids = [129, 133];
export const modules = {
  42071: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      recoverAudio: () => KV
    });
    var kV = FV(1194),
      iV = FV(7941),
      lV = FV(7243);
    let fV = null;

    function KV(VV) {
      var GV;
      const FV = iV.howlerOutput.ctx;
      if (!FV) return;
      if (null === (GV = fV) || void 0 === GV || GV.abort(), fV = null, "hidden" !== document.visibilityState && ("running" === FV.state ? (0, iV.howlerResumed)() : (0, iV.resumeHowler)(), VV()), "running" === FV.state) return;
      const KV = new AbortController;
      fV = KV;
      const yV = VV => {
        "running" !== FV.state ? (0, kV.e)(VV.timeStamp, iV.resumeHowler) : KV.abort()
      };
      for (const kV of lV.g) document.addEventListener(kV, yV, {
        capture: !0,
        signal: KV.signal
      });
      FV.addEventListener("statechange", (() => {
        "running" === FV.state && KV.abort()
      }), {
        signal: KV.signal
      })
    }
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
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);