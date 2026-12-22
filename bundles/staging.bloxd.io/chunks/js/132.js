export const id = 132;
export const ids = [128, 132];
export const modules = {
  42061: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      recoverAudio: () => SI
    });
    var AI = eI(1119),
      XI = eI(7735),
      aI = eI(7046);
    let KI = null;

    function SI(II) {
      var LI;
      const eI = XI.howlerOutput.ctx;
      if (!eI) return;
      if (null === (LI = KI) || void 0 === LI || LI.abort(), KI = null, "hidden" !== document.visibilityState && ("running" === eI.state ? (0, XI.howlerResumed)() : (0, XI.resumeHowler)(), II()), "running" === eI.state) return;
      const SI = new AbortController;
      KI = SI;
      const fI = II => {
        "running" !== eI.state ? (0, AI.e)(II.timeStamp, XI.resumeHowler) : SI.abort()
      };
      for (const AI of aI.h) document.addEventListener(AI, fI, {
        capture: !0,
        signal: SI.signal
      });
      eI.addEventListener("statechange", (() => {
        "running" === eI.state && SI.abort()
      }), {
        signal: SI.signal
      })
    }
  },
  7735: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      Howl: () => XI.Howl,
      Howler: () => XI.Howler,
      howlerOutput: () => fI,
      howlerResumed: () => wI,
      musicOutput: () => zI,
      readyAudioContext: () => UI,
      resumeHowler: () => CI,
      whenAudioOutput: () => JI
    });
    var AI, XI = eI(7740),
      aI = eI(1119),
      KI = eI(7046);
    const SI = XI.Howler,
      fI = SI;

    function GI() {
      var II, LI;
      if (SI.ctx || !SI.usingWebAudio || "undefined" === typeof AudioContext || !(0, KI.m)()) return;
      const eI = navigator.audioSession;
      let AI;
      "auto" === (null === eI || void 0 === eI ? void 0 : eI.type) && (eI.type = "ambient");
      try {
        AI = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const XI = AI.createGain();
      XI.gain.setValueAtTime(SI._muted ? 0 : null !== (II = SI._volume) && void 0 !== II ? II : 1, AI.currentTime), XI.connect(AI.destination), SI.ctx = AI, SI.masterGain = XI, null === (LI = SI._setup) || void 0 === LI || LI.call(SI)
    }
    SI._mobileUnloaded = !0;
    const uI = SI.volume.bind(XI.Howler);
    SI.volume = function() {
      return GI(), uI(...arguments)
    };
    const yI = SI.mute.bind(XI.Howler);
    SI.mute = II => (GI(), yI(II));
    const TI = XI.Howl.prototype,
      HI = TI.init;
    TI.init = function(II) {
      return GI(), HI.call(this, II)
    };
    let vI = [];
    const cI = SI._setup;

    function JI(II) {
      SI.ctx && SI.masterGain ? II() : vI.push(II)
    }

    function BI() {
      for (; SI._html5AudioPool.length < SI.html5PoolSize;) {
        const II = new Audio;
        II._unlocked = !0, SI._releaseHtml5Audio(II)
      }
      for (const LI of SI._howls)
        if (!LI._webAudio)
          for (const eI of LI._getSoundIds()) {
            var II;
            const AI = null === (II = LI._soundById(eI)) || void 0 === II ? void 0 : II._node;
            AI && !AI._unlocked && (AI._unlocked = !0, AI.load())
          }
    }
    SI._setup = function() {
      if (null === cI || void 0 === cI || cI.call(this), SI.ctx && SI.masterGain && vI.length > 0) {
        const LI = vI;
        vI = [];
        for (const eI of LI) try {
          eI()
        } catch (II) {
          console.error("Audio output waiter failed", II)
        }
      }
    }, (0, KI.m)() && (SI._unlockAudio = () => {
      const II = SI.ctx;
      if (SI._audioUnlocked || !II) return;
      SI.autoUnlock = !1;
      const LI = II.createBuffer(1, 1, 22050);
      SI._scratchBuffer = LI;
      const eI = new AbortController;
      let AI = "afterPaint";
      const XI = () => {
          var AI;
          if (SI._audioUnlocked) return;
          null === (AI = SI._autoResume) || void 0 === AI || AI.call(SI);
          const XI = II.createBufferSource();
          XI.buffer = LI, XI.connect(II.destination), XI.start(0), II.resume().catch((() => {})), XI.onended = () => {
            XI.disconnect(0), SI._audioUnlocked = !0, eI.abort();
            for (const II of SI._howls) II._emit("unlock")
          }
        },
        fI = () => {
          BI(), XI()
        },
        GI = LI => {
          if (BI(), "inTap" === AI) {
            if ("running" === II.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), XI()
          } else "afterPaint" === AI && (AI = "queued", (0, aI.e)(LI.timeStamp, (() => {
            AI = "inTap", XI()
          })))
        };
      for (const aI of ["touchstart", "touchend"]) document.addEventListener(aI, fI, {
        capture: !0,
        signal: eI.signal
      });
      for (const aI of KI.e) document.addEventListener(aI, GI, {
        capture: !0,
        signal: eI.signal
      })
    });
    let hI = 0;
    const pI = null === (AI = SI._autoSuspend) || void 0 === AI ? void 0 : AI.bind(XI.Howler);

    function zI() {
      UI();
      const {
        ctx: II,
        masterGain: LI
      } = SI;
      return II && LI ? {
        ctx: II,
        destination: LI,
        holdAwake: II => {
          var LI, eI;
          (hI += II ? 1 : -1, II) ? null === (LI = SI._autoResume) || void 0 === LI || LI.call(SI): null === (eI = SI._autoSuspend) || void 0 === eI || eI.call(SI)
        },
        sleep: () => {
          var LI;
          if (hI > 0 || "suspending" === SI.state || "running" !== II.state) return;
          dI(), null === (LI = SI._autoSuspend) || void 0 === LI || LI.call(SI);
          const eI = SI._suspendTimer;
          if (null === eI || void 0 === eI) return;
          clearTimeout(eI), SI._suspendTimer = null, SI.state = "suspending";
          const AI = () => {
            var II, LI;
            (SI.state = "suspended", SI._resumeAfterSuspend) && (delete SI._resumeAfterSuspend, null === (II = SI._autoResume) || void 0 === II || II.call(SI), null === (LI = SI._autoSuspend) || void 0 === LI || LI.call(SI))
          };
          II.suspend().then(AI, AI)
        },
        wake: CI
      } : null
    }

    function dI() {
      SI._suspendTimer && (clearTimeout(SI._suspendTimer), SI._suspendTimer = null)
    }

    function CI() {
      const II = SI.ctx;
      if (II && "running" !== II.state) {
        if ("suspending" === SI.state) return SI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
        dI(), II.resume().then(mI, (() => {}))
      }
    }

    function wI() {
      "suspending" !== SI.state ? mI() : SI._resumeAfterSuspend = !0
    }

    function mI() {
      var II;
      SI.state = "running";
      for (const LI of SI._howls) LI._emit("resume");
      null === (II = SI._autoSuspend) || void 0 === II || II.call(SI)
    }

    function UI() {
      var II;
      (SI.volume(), SI.ctx && SI.autoUnlock) && (null === (II = SI._unlockAudio) || void 0 === II || II.call(SI))
    }
    pI && (SI._autoSuspend = () => hI > 0 ? XI.Howler : pI()), Promise.all([eI.e(259), eI.e(258)]).then((() => eI(13265))).catch((II => {
      console.error("Button click sound failed to load", II)
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);