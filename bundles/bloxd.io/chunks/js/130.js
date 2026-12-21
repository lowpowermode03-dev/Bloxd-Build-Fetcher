export const id = 130;
export const ids = [126, 130];
export const modules = {
  41663: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      recoverAudio: () => UE
    });
    var uE = XE(1190),
      OE = XE(7917),
      pE = XE(7228);
    let lE = null;

    function UE(EE) {
      var mE;
      const XE = OE.howlerOutput.ctx;
      if (!XE) return;
      if (null === (mE = lE) || void 0 === mE || mE.abort(), lE = null, "hidden" !== document.visibilityState && ("running" === XE.state ? (0, OE.howlerResumed)() : (0, OE.resumeHowler)(), EE()), "running" === XE.state) return;
      const UE = new AbortController;
      lE = UE;
      const DE = EE => {
        "running" !== XE.state ? (0, uE.b)(EE.timeStamp, OE.resumeHowler) : UE.abort()
      };
      for (const uE of pE.d) document.addEventListener(uE, DE, {
        capture: !0,
        signal: UE.signal
      });
      XE.addEventListener("statechange", (() => {
        "running" === XE.state && UE.abort()
      }), {
        signal: UE.signal
      })
    }
  },
  7917: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      Howl: () => OE.Howl,
      Howler: () => OE.Howler,
      howlerOutput: () => DE,
      howlerResumed: () => HE,
      musicOutput: () => TE,
      readyAudioContext: () => jE,
      resumeHowler: () => bE,
      whenAudioOutput: () => AE
    });
    var uE, OE = XE(7919),
      pE = XE(1190),
      lE = XE(7228);
    const UE = OE.Howler,
      DE = UE;

    function qE() {
      var EE, mE;
      if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
      const XE = navigator.audioSession;
      let uE;
      "auto" === (null === XE || void 0 === XE ? void 0 : XE.type) && (XE.type = "ambient");
      try {
        uE = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const OE = uE.createGain();
      OE.gain.setValueAtTime(UE._muted ? 0 : null !== (EE = UE._volume) && void 0 !== EE ? EE : 1, uE.currentTime), OE.connect(uE.destination), UE.ctx = uE, UE.masterGain = OE, null === (mE = UE._setup) || void 0 === mE || mE.call(UE)
    }
    UE._mobileUnloaded = !0;
    const CE = UE.volume.bind(OE.Howler);
    UE.volume = function() {
      return qE(), CE(...arguments)
    };
    const IE = UE.mute.bind(OE.Howler);
    UE.mute = EE => (qE(), IE(EE));
    const cE = OE.Howl.prototype,
      LE = cE.init;
    cE.init = function(EE) {
      return qE(), LE.call(this, EE)
    };
    let ME = [];
    const eE = UE._setup;

    function AE(EE) {
      UE.ctx && UE.masterGain ? EE() : ME.push(EE)
    }

    function PE() {
      for (; UE._html5AudioPool.length < UE.html5PoolSize;) {
        const EE = new Audio;
        EE._unlocked = !0, UE._releaseHtml5Audio(EE)
      }
      for (const mE of UE._howls)
        if (!mE._webAudio)
          for (const XE of mE._getSoundIds()) {
            var EE;
            const uE = null === (EE = mE._soundById(XE)) || void 0 === EE ? void 0 : EE._node;
            uE && !uE._unlocked && (uE._unlocked = !0, uE.load())
          }
    }
    UE._setup = function() {
      if (null === eE || void 0 === eE || eE.call(this), UE.ctx && UE.masterGain && ME.length > 0) {
        const mE = ME;
        ME = [];
        for (const XE of mE) try {
          XE()
        } catch (EE) {
          console.error("Audio output waiter failed", EE)
        }
      }
    }, (0, lE.h)() && (UE._unlockAudio = () => {
      const EE = UE.ctx;
      if (UE._audioUnlocked || !EE) return;
      UE.autoUnlock = !1;
      const mE = EE.createBuffer(1, 1, 22050);
      UE._scratchBuffer = mE;
      const XE = new AbortController;
      let uE = "afterPaint";
      const OE = () => {
          var uE;
          if (UE._audioUnlocked) return;
          null === (uE = UE._autoResume) || void 0 === uE || uE.call(UE);
          const OE = EE.createBufferSource();
          OE.buffer = mE, OE.connect(EE.destination), OE.start(0), EE.resume().catch((() => {})), OE.onended = () => {
            OE.disconnect(0), UE._audioUnlocked = !0, XE.abort();
            for (const EE of UE._howls) EE._emit("unlock")
          }
        },
        DE = () => {
          PE(), OE()
        },
        qE = mE => {
          if (PE(), "inTap" === uE) {
            if ("running" === EE.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), OE()
          } else "afterPaint" === uE && (uE = "queued", (0, pE.b)(mE.timeStamp, (() => {
            uE = "inTap", OE()
          })))
        };
      for (const pE of ["touchstart", "touchend"]) document.addEventListener(pE, DE, {
        capture: !0,
        signal: XE.signal
      });
      for (const pE of lE.c) document.addEventListener(pE, qE, {
        capture: !0,
        signal: XE.signal
      })
    });
    let oE = 0;
    const JE = null === (uE = UE._autoSuspend) || void 0 === uE ? void 0 : uE.bind(OE.Howler);

    function TE() {
      jE();
      const {
        ctx: EE,
        masterGain: mE
      } = UE;
      return EE && mE ? {
        ctx: EE,
        destination: mE,
        holdAwake: EE => {
          var mE, XE;
          (oE += EE ? 1 : -1, EE) ? null === (mE = UE._autoResume) || void 0 === mE || mE.call(UE): null === (XE = UE._autoSuspend) || void 0 === XE || XE.call(UE)
        },
        sleep: () => {
          var mE;
          if (oE > 0 || "suspending" === UE.state || "running" !== EE.state) return;
          yE(), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE);
          const XE = UE._suspendTimer;
          if (null === XE || void 0 === XE) return;
          clearTimeout(XE), UE._suspendTimer = null, UE.state = "suspending";
          const uE = () => {
            var EE, mE;
            (UE.state = "suspended", UE._resumeAfterSuspend) && (delete UE._resumeAfterSuspend, null === (EE = UE._autoResume) || void 0 === EE || EE.call(UE), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE))
          };
          EE.suspend().then(uE, uE)
        },
        wake: bE
      } : null
    }

    function yE() {
      UE._suspendTimer && (clearTimeout(UE._suspendTimer), UE._suspendTimer = null)
    }

    function bE() {
      const EE = UE.ctx;
      if (EE && "running" !== EE.state) {
        if ("suspending" === UE.state) return UE._resumeAfterSuspend = !0, void EE.resume().catch((() => {}));
        yE(), EE.resume().then(hE, (() => {}))
      }
    }

    function HE() {
      "suspending" !== UE.state ? hE() : UE._resumeAfterSuspend = !0
    }

    function hE() {
      var EE;
      UE.state = "running";
      for (const mE of UE._howls) mE._emit("resume");
      null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
    }

    function jE() {
      var EE;
      (UE.volume(), UE.ctx && UE.autoUnlock) && (null === (EE = UE._unlockAudio) || void 0 === EE || EE.call(UE))
    }
    JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
      console.error("Button click sound failed to load", EE)
    }))
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);