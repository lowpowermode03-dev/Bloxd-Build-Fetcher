export const id = 130;
export const ids = [128, 130];
export const modules = {
  38887: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      countDecodesAs: () => yI,
      decodedAudio: () => TI
    });
    var AI = eI(5853),
      XI = eI(7735);
    const aI = XI.Howler,
      KI = new Map;
    let SI = 0;
    const fI = {
        song: 0,
        sound: 0
      },
      GI = new WeakMap,
      uI = new WeakSet;

    function yI(II, LI) {
      return GI.set(II, LI), II
    }

    function TI() {
      return {
        bytes: SI,
        songsDecoded: fI.song,
        soundsDecoded: fI.sound
      }
    }

    function HI(II) {
      if (uI.has(II)) return;
      uI.add(II);
      const LI = 1 === II.decodeAudioData.length,
        eI = II.decodeAudioData.bind(II);
      II.decodeAudioData = (II, AI, XI) => {
        const uI = II => {
          const LI = aI._howls.filter((II => "loaded" !== II._state));
          try {
            null === AI || void 0 === AI || AI(II)
          } finally {
            const eI = LI.find((II => "loaded" === II._state));
            void 0 !== eI && "string" === typeof eI._src && function(II, LI, eI) {
              var AI;
              SI += eI - (null !== (AI = KI.get(LI)) && void 0 !== AI ? AI : 0), KI.set(LI, eI);
              const XI = GI.get(II);
              void 0 !== XI && fI[XI]++
            }(eI, eI._src, II.length * II.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return II
        };
        if (!LI) return eI(II, uI, XI);
        const yI = eI(II).then(uI);
        return yI.catch((II => {
          null === XI || void 0 === XI || XI(II)
        })), yI
      }
    }(0, AI.h)(TI);
    const vI = XI.Howl.prototype,
      cI = vI.init;
    vI.init = function(II) {
      return XI.Howler.volume(), aI.ctx && HI(aI.ctx), cI.call(this, II)
    };
    const JI = vI.unload;
    vI.unload = function() {
      const II = this._src,
        LI = JI.call(this);
      if ("string" !== typeof II) return LI;
      const eI = KI.get(II);
      return void 0 !== eI && function(II) {
        return !aI._howls.some((LI => LI._src === II || "string" === typeof LI._src && II.indexOf(LI._src) >= 0))
      }(II) && (KI.delete(II), SI -= eI), LI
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